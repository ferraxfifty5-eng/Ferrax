"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type SubmissionResult = {
  ok?: boolean;
  error?: string;
  delivery?: "sent" | "local-only" | "partial";
  warning?: string;
};

export function AiProjectForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "local-only" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(form),
      });
      const result = (await response.json().catch(() => null)) as SubmissionResult | null;
      if (!response.ok || !result?.ok) throw new Error(result?.error ?? "We could not submit your enquiry.");

      form.reset();
      if (result.delivery === "local-only") {
        setStatus("local-only");
        setMessage("Your enquiry was saved locally, but was not sent to an external inbox. Please contact FERRAX directly while the delivery integration is being configured.");
        return;
      }

      setStatus("sent");
      setMessage(result.delivery === "partial"
        ? "Your enquiry was saved locally and accepted by at least one delivery provider. Another provider reported an issue; contact FERRAX if you need confirmation."
        : "Your project enquiry has been received. The FERRAX team will review your requirements.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong while submitting your enquiry.");
    }
  }

  return (
    <form className="ai-project-form" id="pilot-form" onSubmit={handleSubmit}>
      <input type="hidden" name="formType" value="ai-data-project" />
      <label className="honeypot" aria-hidden="true">
        Leave this blank
        <input tabIndex={-1} autoComplete="off" name="websiteConfirm" />
      </label>

      <div className="ai-form-grid">
        <label>
          Full name
          <input required autoComplete="name" maxLength={100} name="name" />
        </label>
        <label>
          Company name
          <input required autoComplete="organization" maxLength={120} name="company" />
        </label>
        <label>
          Business email
          <input required autoComplete="email" maxLength={160} name="email" type="email" />
        </label>
        <label>
          Country
          <input required autoComplete="country-name" maxLength={100} name="country" />
        </label>
        <label>
          Project type
          <select required defaultValue="" name="projectType">
            <option disabled value="">Select a project type</option>
            <option>Image annotation</option>
            <option>Video annotation</option>
            <option>Bounding box annotation</option>
            <option>Quality assurance</option>
            <option>Other AI data services</option>
          </select>
        </label>
        <label>
          Engagement path
          <select required defaultValue="Paid pilot" name="engagementType">
            <option>Paid pilot</option>
            <option>Ongoing project discussion</option>
          </select>
        </label>
        <label>
          Dataset type
          <select required defaultValue="" name="datasetType">
            <option disabled value="">Select dataset type</option>
            <option>Image</option>
            <option>Video</option>
            <option>Image and video</option>
          </select>
        </label>
        <label>
          Estimated data volume
          <input required maxLength={120} name="dataVolume" placeholder="For example, number of images, frames or hours" />
        </label>
        <label>
          Expected start date
          <input required name="expectedStartDate" type="date" />
        </label>
        <label>
          Budget range
          <input required maxLength={100} name="budget" placeholder="Enter a range or write “to be discussed”" />
        </label>
        <label className="ai-form-wide">
          Project description
          <textarea required maxLength={3000} name="description" rows={6} placeholder="Describe the task, guidelines, quality expectations and any relevant project context." />
        </label>
        <label className="ai-form-wide">
          Optional sample-file attachment
          <input accept=".jpg,.jpeg,.png,.webp,.mp4,.mov,.json,.csv" name="sampleFile" type="file" />
          <span className="ai-form-help">Maximum 5 MB. Sample files are routed only when the secure project-intake webhook is configured.</span>
        </label>
      </div>

      <label className="ai-form-consent">
        <input required name="consent" type="checkbox" value="on" />
        I agree that FERRAX may contact me about this project enquiry.
      </label>
      <button className="button" disabled={status === "submitting"} type="submit">
        {status === "submitting" ? "Submitting..." : "Submit project enquiry"} <i aria-hidden="true">-&gt;</i>
      </button>
      {message && (
        <p className={`form-${status === "error" ? "error" : "success"}`} role={status === "error" ? "alert" : "status"}>
          {message}
        </p>
      )}
    </form>
  );
}
