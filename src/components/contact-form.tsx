"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const serviceCategories = [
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
];

type FormProps = {
  title?: string;
  audit?: boolean;
  initialService?: string;
};

function getEngagementType(service: string) {
  if (service === "Event Promotion & Distribution Operations") return "Paid pilot projects";
  if (service === "AI Data Services") return "Paid pilot";
  if (service === "Medical Transcription") return "Transcription project discussion";
  if (service === "US Property Title Search") return "Title search project discussion";
  return "Initial discussion";
}

export function Form({ title = "Growth audit request", audit = false, initialService = "AI Data Services" }: FormProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [deliveryStatus, setDeliveryStatus] = useState<"sent" | "local-only" | "partial" | null>(null);
  const [serviceCategory, setServiceCategory] = useState(
    serviceCategories.includes(initialService) ? initialService : "AI Data Services",
  );
  const [engagementType, setEngagementType] = useState(getEngagementType(serviceCategory));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    const values = {
      name: String(payload.name ?? "").trim(),
      company: String(payload.company ?? "").trim(),
      website: String(payload.website ?? "").trim(),
      industry: String(payload.industry ?? "").trim(),
      location: String(payload.location ?? "").trim(),
      email: String(payload.email ?? "").trim(),
      phone: String(payload.phone ?? "").trim(),
      budget: String(payload.budget ?? "").trim(),
      objective: String(payload.objective ?? "").trim(),
      channels: String(payload.channels ?? "").trim(),
      challenge: String(payload.challenge ?? "").trim(),
      service: String(payload.service ?? "").trim(),
      engagementType: String(payload.engagementType ?? "").trim(),
      description: String(payload.description ?? "").trim(),
      consent: String(payload.consent ?? ""),
      country: String(payload.country ?? "").trim(),
      monthlyAudioVolume: String(payload.monthlyAudioVolume ?? "").trim(),
      turnaroundTime: String(payload.turnaroundTime ?? "").trim(),
      titleResearchService: String(payload.titleResearchService ?? "").trim(),
      monthlySearchVolume: String(payload.monthlySearchVolume ?? "").trim(),
      projectType: String(payload.projectType ?? "").trim(),
    };

    const requiredFields = [values.name, values.company, values.email, values.consent];

    if (audit) {
      requiredFields.push(
        values.phone,
        values.website,
        values.industry,
        values.location,
        values.budget,
        values.objective,
        values.channels,
        values.challenge,
      );
    } else if (values.service === "Medical Transcription") {
      requiredFields.push(values.country, values.projectType, values.monthlyAudioVolume, values.turnaroundTime, values.description);
    } else if (values.service === "US Property Title Search") {
      requiredFields.push(values.country, values.titleResearchService, values.monthlySearchVolume, values.turnaroundTime, values.description);
    } else {
      requiredFields.push(values.phone, values.website, values.industry, values.service, values.engagementType, values.budget, values.description);
    }

    if (requiredFields.some((field) => field.length === 0)) {
      setStatus("error");
      setErrorMessage("Please complete all required fields before submitting.");
      return;
    }

    if (!values.email.includes("@") || !values.email.includes(".")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!["Medical Transcription", "US Property Title Search"].includes(values.service) && !/^https?:\/\//i.test(values.website)) {
      setStatus("error");
      setErrorMessage("Please enter a valid website URL including http:// or https://");
      return;
    }

    if (values.consent.toLowerCase() !== "on") {
      setStatus("error");
      setErrorMessage("Please confirm the privacy consent checkbox.");
      return;
    }

    setStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string; delivery?: "sent" | "local-only" | "partial" } | null;
      if (!response.ok || !data?.ok) throw new Error(data?.error ?? "delivery failed");

      form.reset();
      setStatus("success");
      setDeliveryStatus(data?.delivery ?? "local-only");
      setErrorMessage("");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong while sending the form.");
    }
  }

  return (
    <section className="section shell form-section">
      <div className="form-intro"><p className="eyebrow">Private briefing room</p><h2>Make the next <em>move clearer.</em></h2><p>Share the context behind the challenge. We will come back with the most useful next step.</p></div>
      <form onSubmit={handleSubmit}>
        <h2>{title}</h2>
        <input type="hidden" name="formType" value={audit ? "growth-audit" : "contact"} />

        <label className="honeypot" aria-hidden="true">
          Leave this blank
          <input tabIndex={-1} autoComplete="off" name="websiteConfirm" />
        </label>

        <label>
          Name
          <input required maxLength={100} name="name" autoComplete="name" />
        </label>

        <label>
          Company
          <input required maxLength={120} name="company" autoComplete="organization" />
        </label>

        {(!serviceCategory || !["Medical Transcription", "US Property Title Search"].includes(serviceCategory)) && (
          <label>
            Website
            <input required={audit || !["Medical Transcription", "US Property Title Search"].includes(serviceCategory)} type="url" maxLength={200} name="website" autoComplete="url" />
          </label>
        )}

        {audit ? (
          <>
            <label>
              Industry
              <input required maxLength={100} name="industry" />
            </label>
            <label>
              Location
              <input required maxLength={100} name="location" />
            </label>
            <label>
              Phone
              <input required maxLength={40} name="phone" autoComplete="tel" />
            </label>
            <label>
              Monthly marketing budget
              <input required maxLength={100} name="budget" />
            </label>
            <label>
              Main objective
              <textarea required maxLength={1000} name="objective" rows={3} />
            </label>
            <label>
              Current marketing channels
              <textarea required maxLength={1000} name="channels" rows={3} />
            </label>
            <label>
              Biggest challenge
              <textarea required maxLength={1000} name="challenge" rows={3} />
            </label>
          </>
        ) : (
          <>
            {!["Medical Transcription", "US Property Title Search"].includes(serviceCategory) && (
              <>
                <label>
                  Industry
                  <input required maxLength={100} name="industry" />
                </label>
                <label>
                  Phone
                  <input required maxLength={40} name="phone" autoComplete="tel" />
                </label>
              </>
            )}
            <label>
              Enquiry category
              <select
                required
                name="service"
                value={serviceCategory}
                onChange={(event) => {
                  const category = event.target.value;
                  setServiceCategory(category);
                  setEngagementType(getEngagementType(category));
                }}
              >
                {serviceCategories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <label>
              Project path
              <select required name="engagementType" value={engagementType} onChange={(event) => setEngagementType(event.target.value)}>
                {serviceCategory === "Event Promotion & Distribution Operations" ? (
                  <>
                    <option>Paid pilot projects</option>
                    <option>Per-approved-listing engagement</option>
                    <option>Monthly operational support</option>
                    <option>Long-term fulfilment partnership</option>
                  </>
                ) : serviceCategory === "AI Data Services" ? (
                  <>
                    <option>Paid pilot</option>
                    <option>Ongoing project discussion</option>
                  </>
                ) : serviceCategory === "Medical Transcription" ? (
                  <option>Transcription project discussion</option>
                ) : serviceCategory === "US Property Title Search" ? (
                  <option>Title search project discussion</option>
                ) : (
                  <option>Initial discussion</option>
                )}
              </select>
            </label>
            {["Medical Transcription", "US Property Title Search"].includes(serviceCategory) && (
              <>
                <label>
                  Country
                  <input required maxLength={100} name="country" autoComplete="country-name" />
                </label>
              </>
            )}
            {serviceCategory === "Medical Transcription" && (
              <>
                <label>
                  Project type
                  <select required defaultValue="" name="projectType">
                    <option disabled value="">Select a project type</option>
                    <option>English Medical Audio Transcription</option>
                    <option>General Medical Transcription</option>
                    <option>Clinical Notes Transcription</option>
                    <option>Medical Report Transcription</option>
                    <option>Independent Quality Review</option>
                  </select>
                </label>
                <label>
                  Expected monthly audio volume
                  <input required maxLength={120} name="monthlyAudioVolume" placeholder="For example, hours or files per month" />
                </label>
                <label>
                  Required turnaround time
                  <input required maxLength={120} name="turnaroundTime" />
                </label>
              </>
            )}
            {serviceCategory === "US Property Title Search" && (
              <>
                <label>
                  Required property research service
                  <select required defaultValue="" name="titleResearchService">
                    <option disabled value="">Select a title research service</option>
                    <option>Property ownership record research</option>
                    <option>Historical property record review</option>
                    <option>Title search documentation</option>
                    <option>Property data processing</option>
                    <option>Quality control</option>
                  </select>
                </label>
                <label>
                  Expected monthly search volume
                  <input required maxLength={120} name="monthlySearchVolume" />
                </label>
                <label>
                  Required turnaround time
                  <input required maxLength={120} name="turnaroundTime" />
                </label>
              </>
            )}
            {!["Medical Transcription", "US Property Title Search"].includes(serviceCategory) && (
              <label>
                Budget
                <input required maxLength={100} name="budget" />
              </label>
            )}
            <label>
              Project description
              <textarea required maxLength={1500} name="description" rows={5} />
            </label>
          </>
        )}

        <label>
          Email
          <input required maxLength={160} type="email" name="email" autoComplete="email" />
        </label>

        <label className="consent">
          <input required type="checkbox" name="consent" value="on" /> I agree to be contacted about this enquiry.
        </label>

        <button className="button" type="submit">
          Send enquiry <i>-&gt;</i>
        </button>

        {status === "success" && (
          <p className="form-success" role="status">
            <strong>{deliveryStatus === "local-only"
              ? "Your request was saved locally, but was not sent to an external inbox. Please contact FERRAX directly while the delivery integration is being configured."
              : deliveryStatus === "partial"
                ? "Your request was saved locally and accepted by at least one delivery provider. Another provider reported an issue; contact FERRAX if you need confirmation."
                : audit ? "Your Growth Audit Request Has Been Received." : "Your request has been received."}</strong>
          </p>
        )}

        {status === "error" && (
          <p className="form-error" role="alert">{errorMessage || "There was a problem with your submission."}</p>
        )}
      </form>
    </section>
  );
}
