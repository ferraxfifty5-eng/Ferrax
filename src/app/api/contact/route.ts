import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

const contactRequiredFields = ["name", "company", "email"];
const auditRequiredFields = ["name", "company", "email", "phone", "website", "industry", "location", "budget", "objective", "channels", "challenge"];
const aiDataRequiredFields = ["name", "company", "email", "country", "projectType", "datasetType", "engagementType", "dataVolume", "expectedStartDate", "budget", "description"];
const aiDataProjectTypes = new Set([
  "Image annotation",
  "Video annotation",
  "Bounding box annotation",
  "Quality assurance",
  "Other AI data services",
]);
const allowedSampleTypes = new Set(["image/jpeg", "image/png", "image/webp", "video/mp4", "video/quicktime", "application/json", "text/csv", "application/vnd.ms-excel"]);
const aiDataDatasetTypes = new Set(["Image", "Video", "Image and video"]);
const contactServices = new Set([
  "AI Data Services",
  "Digital Marketing",
  "B2B Lead Generation",
  "Branding & Creative",
  "Website Development",
  "E-commerce",
  "Technology Solutions",
  "Business Process Automation",
  "Technology Partnerships",
  "Event Promotion & Distribution Operations",
  "Medical Transcription",
  "US Property Title Search",
  "Other Enquiries",
]);
const contactEngagementTypes = new Set([
  "Paid pilot",
  "Ongoing project discussion",
  "Transcription project discussion",
  "Title search project discussion",
  "Paid pilot projects",
  "Per-approved-listing engagement",
  "Monthly operational support",
  "Long-term fulfilment partnership",
  "Initial discussion",
]);
const maxSampleBytes = 5 * 1024 * 1024;
const maxLengths: Record<string, number> = { name: 100, company: 120, email: 160, website: 200, industry: 100, location: 100, budget: 100, objective: 1000, channels: 1000, challenge: 1000, phone: 40, service: 120, engagementType: 100, description: 3000, country: 100, projectType: 120, datasetType: 80, dataVolume: 120, expectedStartDate: 40, monthlyAudioVolume: 120, turnaroundTime: 120, titleResearchService: 120, monthlySearchVolume: 120 };
const rateLimitWindowMs = 60_000;
const configuredRateLimit = Number(process.env.CONTACT_RATE_LIMIT ?? 5);
const rateLimitMaxRequests = Number.isFinite(configuredRateLimit) && configuredRateLimit > 0 ? Math.floor(configuredRateLimit) : 5;
const maxRequestBytes = 32_768;
const maxMultipartRequestBytes = maxSampleBytes + 65_536;
const requestLog = new Map<string, number[]>();
const submissionStore = process.env.CONTACT_SUBMISSIONS_PATH ?? path.join(process.cwd(), ".data", "contact-submissions.json");

function isNonEmptyString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

function isMissingFileError(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] ?? character);
}

function getClientAddress(request: Request) {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwardedFor || "unknown";
}

function checkRateLimit(address: string) {
  const now = Date.now();
  const recent = (requestLog.get(address) ?? []).filter((time) => now - time < rateLimitWindowMs);

  if (requestLog.size > 10_000) {
    for (const [key, timestamps] of requestLog) {
      if (!timestamps.some((time) => now - time < rateLimitWindowMs)) requestLog.delete(key);
    }
  }

  if (recent.length >= rateLimitMaxRequests) {
    const retryAfter = Math.max(1, Math.ceil((recent[0] + rateLimitWindowMs - now) / 1000));
    return { allowed: false, retryAfter };
  }

  requestLog.set(address, [...recent, now]);
  return { allowed: true, retryAfter: 0 };
}

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return !origin || origin === new URL(request.url).origin;
}

async function deliverToHubSpot(submission: Record<string, string>) {
  const token = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
  if (!token) return true;

  const nameParts = submission.name.split(/\s+/);
  const response = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      properties: {
        email: submission.email,
        firstname: nameParts[0],
        lastname: nameParts.slice(1).join(" "),
        company: submission.company,
        phone: submission.phone,
        website: submission.website,
        lifecyclestage: "lead",
      },
    }),
    cache: "no-store",
  });

  if (response.ok || response.status === 409) return true;
  throw new Error("HubSpot delivery failed");
}

async function deliverToResend(submission: Record<string, string>) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return true;

  const lines = Object.entries(submission)
    .filter(([key]) => !["ipAddress", "consent"].includes(key))
    .map(([key, value]) => `<p><strong>${escapeHtml(key)}:</strong> ${escapeHtml(value)}</p>`)
    .join("");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev",
      to: [process.env.RESEND_TO_EMAIL ?? "thedarkeight8@gmail.com"],
      subject: `${submission.formType === "growth-audit" ? "Growth audit" : submission.formType === "ai-data-project" ? "AI data project enquiry" : submission.service === "Event Promotion & Distribution Operations" ? "Event operations enquiry" : submission.service === "AI Data Services" ? "AI data enquiry" : "Contact enquiry"}: ${submission.company}`,
      html: `<h2>FERRAX enquiry</h2>${lines}`,
      reply_to: submission.email,
    }),
    cache: "no-store",
  });

  if (!response.ok) throw new Error("Resend delivery failed");
  return true;
}

async function deliverToWebhook(submission: Record<string, string>, sampleFile?: File) {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) return true;

  if (sampleFile) {
    const formData = new FormData();
    formData.set("submission", JSON.stringify(submission));
    const safeName = sampleFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    formData.set("sampleFile", sampleFile, `${randomUUID()}-${safeName}`);
    const response = await fetch(webhookUrl, { method: "POST", body: formData, cache: "no-store" });
    if (!response.ok) throw new Error("Webhook delivery failed");
    return true;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(submission),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Webhook delivery failed");
  return true;
}

async function persistSubmission(submission: Record<string, unknown>) {
  await mkdir(path.dirname(submissionStore), { recursive: true });

  let payload: unknown[] = [];

  try {
    const existing = await readFile(/* turbopackIgnore: true */ submissionStore, "utf8");
    const parsed = JSON.parse(existing);
    if (!Array.isArray(parsed)) throw new Error("The contact submission store is not a valid list.");
    payload = parsed;
  } catch (error) {
    if (!isMissingFileError(error)) throw error;
  }

  payload.push({
    ...submission,
    createdAt: new Date().toISOString(),
  });

  await writeFile(submissionStore, JSON.stringify(payload, null, 2), "utf8");
}

export async function POST(request: Request) {
  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json({ error: "Cross-origin requests are not allowed." }, { status: 403 });
    }

    const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
    const isMultipart = contentType.includes("multipart/form-data");
    if (!isMultipart && !contentType.includes("application/json")) {
      return NextResponse.json({ error: "JSON or multipart form data is required." }, { status: 415 });
    }
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > (isMultipart ? maxMultipartRequestBytes : maxRequestBytes)) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }

    const address = getClientAddress(request);
    const rateLimit = checkRateLimit(address);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } },
      );
    }

    let body: Record<string, unknown>;
    let sampleFile: File | undefined;
    if (isMultipart) {
      const formData = await request.formData();
      body = {};
      for (const [key, value] of formData.entries()) {
        if (key === "sampleFile" && value instanceof File && value.size > 0) {
          sampleFile = value;
        } else if (typeof value === "string") {
          body[key] = value;
        }
      }
    } else {
      const rawBody = await request.text();
      if (new TextEncoder().encode(rawBody).byteLength > maxRequestBytes) {
        return NextResponse.json({ error: "Request is too large." }, { status: 413 });
      }

      let parsedBody: unknown;
      try {
        parsedBody = JSON.parse(rawBody);
      } catch {
        return NextResponse.json({ error: "A valid JSON object is required." }, { status: 400 });
      }
      if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
        return NextResponse.json({ error: "A JSON object is required." }, { status: 400 });
      }
      body = parsedBody as Record<string, unknown>;
    }

    if (body.websiteConfirm) {
      return NextResponse.json({ ok: true });
    }

    const formType = body.formType;
    if (formType !== "growth-audit" && formType !== "ai-data-project" && formType !== "contact") {
      return NextResponse.json({ error: "A valid enquiry type is required." }, { status: 400 });
    }
    if (sampleFile && formType !== "ai-data-project") {
      return NextResponse.json({ error: "Sample-file uploads are only available for AI data project enquiries." }, { status: 400 });
    }
    if (sampleFile && !process.env.CONTACT_WEBHOOK_URL) {
      return NextResponse.json({ error: "Sample-file uploads are unavailable until secure project intake is configured. Remove the file or contact FERRAX directly." }, { status: 503 });
    }
    if (sampleFile && (sampleFile.size > maxSampleBytes || !allowedSampleTypes.has(sampleFile.type))) {
      return NextResponse.json({ error: "Use a sample file under 5 MB in JPEG, PNG, WebP, MP4, MOV, JSON, or CSV format." }, { status: 400 });
    }
    if (sampleFile && sampleFile.name.length > 200) {
      return NextResponse.json({ error: "The sample-file name is too long." }, { status: 400 });
    }

    const requiredFields = formType === "growth-audit"
      ? auditRequiredFields
      : formType === "ai-data-project"
        ? aiDataRequiredFields
        : contactRequiredFields;
    const missing = requiredFields.filter((field) => !isNonEmptyString(body[field]));

    if (formType === "growth-audit") {
      if (!isNonEmptyString(body.challenge) || !isNonEmptyString(body.location) || !isNonEmptyString(body.channels)) {
        missing.push("challenge", "location", "channels");
      }
    }
    if (formType === "contact") {
      if (body.service === "Medical Transcription") {
        for (const field of ["country", "projectType", "monthlyAudioVolume", "turnaroundTime", "description"]) {
          if (!isNonEmptyString(body[field])) missing.push(field);
        }
      } else if (body.service === "US Property Title Search") {
        for (const field of ["country", "titleResearchService", "monthlySearchVolume", "turnaroundTime", "description"]) {
          if (!isNonEmptyString(body[field])) missing.push(field);
        }
      } else {
        for (const field of ["phone", "website", "industry", "service", "engagementType", "budget", "description"]) {
          if (!isNonEmptyString(body[field])) missing.push(field);
        }
      }
    }

    if (missing.length) {
      return NextResponse.json({ error: `Missing fields: ${[...new Set(missing)].join(", ")}` }, { status: 400 });
    }

    if (typeof body.consent !== "string" || body.consent.toLowerCase() !== "on") {
      return NextResponse.json({ error: "Consent is required." }, { status: 400 });
    }

    const email = String(body.email).trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
    }

    const website = String(body.website ?? "").trim();
    if (formType === "contact" && !["Medical Transcription", "US Property Title Search"].includes(String(body.service)) && (!website || !/^https?:\/\//i.test(website))) {
      return NextResponse.json({ error: "A valid website URL is required." }, { status: 400 });
    }
    if (formType === "ai-data-project" && !aiDataProjectTypes.has(String(body.projectType))) {
      return NextResponse.json({ error: "Choose a valid AI data project type." }, { status: 400 });
    }
    if (formType === "ai-data-project" && !aiDataDatasetTypes.has(String(body.datasetType))) {
      return NextResponse.json({ error: "Choose a valid dataset type." }, { status: 400 });
    }
    if (formType === "ai-data-project" && !["Paid pilot", "Ongoing project discussion"].includes(String(body.engagementType))) {
      return NextResponse.json({ error: "Choose a valid AI data engagement path." }, { status: 400 });
    }
    if (formType === "contact" && !contactServices.has(String(body.service))) {
      return NextResponse.json({ error: "Choose a valid enquiry category." }, { status: 400 });
    }
    if (formType === "contact" && !contactEngagementTypes.has(String(body.engagementType))) {
      return NextResponse.json({ error: "Choose a valid project path." }, { status: 400 });
    }
    const expectedStartDate = String(body.expectedStartDate ?? "");
    const parsedStartDate = new Date(`${expectedStartDate}T00:00:00.000Z`);
    if (formType === "ai-data-project" && (
      !/^\d{4}-\d{2}-\d{2}$/.test(expectedStartDate)
      || Number.isNaN(parsedStartDate.valueOf())
      || parsedStartDate.toISOString().slice(0, 10) !== expectedStartDate
    )) {
      return NextResponse.json({ error: "Enter a valid expected start date." }, { status: 400 });
    }

    for (const [field, maxLength] of Object.entries(maxLengths)) {
      if (typeof body[field] === "string" && body[field].length > maxLength) {
        return NextResponse.json({ error: `${field} is too long.` }, { status: 400 });
      }
    }

    const textField = (field: string) => typeof body[field] === "string" ? String(body[field]).trim() : "";
    const cleanedBody = {
      formType,
      name: String(body.name).trim(),
      company: String(body.company).trim(),
      email,
      website: textField("website"),
      country: textField("country"),
      projectType: textField("projectType"),
      datasetType: textField("datasetType"),
      engagementType: textField("engagementType"),
      dataVolume: textField("dataVolume"),
      expectedStartDate: textField("expectedStartDate"),
      industry: textField("industry"),
      service: textField("service"),
      budget: textField("budget"),
      phone: textField("phone"),
      description: textField("description"),
      objective: textField("objective"),
      challenge: textField("challenge"),
      location: textField("location"),
      channels: textField("channels"),
      monthlyAudioVolume: textField("monthlyAudioVolume"),
      turnaroundTime: textField("turnaroundTime"),
      titleResearchService: textField("titleResearchService"),
      monthlySearchVolume: textField("monthlySearchVolume"),
      sampleFileName: sampleFile?.name ?? "",
      source: "website-contact-form",
      ipAddress: address,
    } as Record<string, string>;

    const deliveryTasks: Array<{ provider: string; promise: Promise<boolean> }> = [];
    if (process.env.HUBSPOT_PRIVATE_APP_TOKEN) deliveryTasks.push({ provider: "HubSpot", promise: deliverToHubSpot(cleanedBody) });
    if (process.env.RESEND_API_KEY) deliveryTasks.push({ provider: "Resend", promise: deliverToResend(cleanedBody) });
    if (process.env.CONTACT_WEBHOOK_URL) deliveryTasks.push({ provider: "webhook", promise: deliverToWebhook(cleanedBody, sampleFile) });
    const deliveryResults = await Promise.allSettled(deliveryTasks.map(({ promise }) => promise));
    const providerFailures = deliveryResults.filter((result) => result.status === "rejected");
    const successfulProviders = deliveryResults.length - providerFailures.length;
    const sampleDeliveryFailed = sampleFile && deliveryResults.some(
      (result, index) => deliveryTasks[index].provider === "webhook" && result.status === "rejected",
    );

    await persistSubmission(cleanedBody);

    if (sampleDeliveryFailed) {
      return NextResponse.json({ error: "The enquiry details were saved locally, but sample-file delivery failed. Remove the attachment and resubmit or contact FERRAX directly." }, { status: 502 });
    }

    if (providerFailures.length > 0 && successfulProviders > 0) {
      return NextResponse.json({
        ok: true,
        stored: true,
        delivery: "partial",
        warning: "Some external delivery providers failed; the enquiry was saved locally and at least one provider accepted it.",
      });
    }

    if (providerFailures.length > 0 || deliveryTasks.length === 0) {
      return NextResponse.json({
        ok: true,
        stored: true,
        delivery: "local-only",
        warning: providerFailures.length > 0
          ? "External delivery failed; submission was saved locally for review."
          : "No external delivery provider is configured; submission was saved locally only.",
      }, { status: 200 });
    }

    return NextResponse.json({ ok: true, stored: true, delivery: "sent" });
  } catch (error) {
    console.error("Contact submission processing failed.", error);
    return NextResponse.json({ error: "Unable to process your enquiry right now. Please try again later." }, { status: 500 });
  }
}
