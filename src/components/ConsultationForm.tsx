"use client";
import { useRef, useState } from "react";
import { Download, LoaderCircle, Check, AlertCircle } from "lucide-react";
import { enquirySchema } from "@/lib/enquiry";
export default function ConsultationForm({ enabled }: { enabled: boolean }) {
  const form = useRef<HTMLFormElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle");
  const read = () => {
    const data = Object.fromEntries(new FormData(form.current!));
    return { ...data, consent: data.consent === "on" };
  };
  const validate = () => {
    const result = enquirySchema.safeParse(read());
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors as Record<string, string[]>);
      setMessage("Please check the highlighted fields.");
      setStatus("error");
      feedback.current?.focus();
      return null;
    }
    setErrors({});
    return result.data;
  };
  const download = () => {
    const data = validate();
    if (!data) return;
    const text = `GREENSOLVE — PROJECT ENQUIRY DRAFT\nNOT SENT\n\nName: ${data.name}\nOrganisation: ${data.company}\nPhone: ${data.phone}\nEmail: ${data.email}\nProject location: ${data.location}\nProject type: ${data.projectType}\nEstimated timeline: ${data.timeline || "Not specified"}\n\n${data.description}\n\nConsent: The sender agrees to being contacted about this enquiry.\n\nThis draft was downloaded to your device. It has not been sent to Greensolve.`;
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Greensolve-Project-Enquiry.txt";
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage(
      "Your enquiry draft has been downloaded to your device. It has not been sent to Greensolve.",
    );
    setStatus("idle");
  };
  const field = (
    name: string,
    label: string,
    type = "text",
    autoComplete?: string,
    required = true,
  ) => (
    <div className="field" key={name}>
      <label htmlFor={name}>
        {label}
        {!required && <span> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        maxLength={name === "phone" ? 30 : 254}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <p className="field-error" id={`${name}-error`}>
          {errors[name][0]}
        </p>
      )}
    </div>
  );
  return (
    <form
      ref={form}
      className="consultation-form"
      id="enquiry"
      onSubmit={async (event) => {
        event.preventDefault();
        const data = validate();
        if (!data) return;
        if (!enabled) {
          setStatus("error");
          setMessage(
            "Online delivery is not connected. Your enquiry has not been sent. You can download a draft instead.",
          );
          return;
        }
        setStatus("pending");
        setMessage("Sending your enquiry…");
        try {
          const response = await fetch("/api/enquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          const result = await response.json();
          if (!response.ok) {
            setErrors(result.fields || {});
            throw new Error(result.error || "Your enquiry could not be sent.");
          }
          setStatus("success");
          setMessage(result.message);
          form.current?.reset();
        } catch (error) {
          setStatus("error");
          setMessage(
            error instanceof Error
              ? error.message
              : "Connection failed. Your enquiry has not been sent.",
          );
        }
        feedback.current?.focus();
      }}
      noValidate
    >
      <div className="form-heading">
        <p className="eyebrow">A conversation starts here</p>
        <h2>
          Tell us about
          <br />
          <span className="serif">your project.</span>
        </h2>
        <p>
          Share the essentials so the right management scope can be discussed.
        </p>
      </div>
      {!enabled && (
        <div className="delivery-notice">
          <AlertCircle size={20} aria-hidden="true" />
          <p>
            <strong>Online enquiries are not connected yet.</strong> You can
            prepare and download a project brief below. Nothing will be sent or
            stored by this website.
          </p>
        </div>
      )}
      {field("name", "Full name", "text", "name")}
      {field(
        "company",
        "Company / organisation",
        "text",
        "organization",
        false,
      )}
      {field("phone", "Phone number", "tel", "tel")}
      {field("email", "Email address", "email", "email")}
      {field("location", "Project location", "text", "address-level2")}
      <div className="field">
        <label htmlFor="projectType">Project type</label>
        <select
          name="projectType"
          id="projectType"
          required
          defaultValue=""
          aria-invalid={!!errors.projectType}
          aria-describedby={
            errors.projectType ? "projectType-error" : undefined
          }
        >
          <option value="" disabled>
            Select project type
          </option>
          {["Residential", "Commercial", "Industrial", "Other"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        {errors.projectType && (
          <p className="field-error" id="projectType-error">
            Select a project type.
          </p>
        )}
      </div>
      {field("timeline", "Estimated timeline", "text", undefined, false)}
      <div className="field">
        <label htmlFor="description">Project description</label>
        <textarea
          id="description"
          name="description"
          rows={5}
          minLength={20}
          maxLength={5000}
          required
          aria-invalid={!!errors.description}
          aria-describedby="description-hint description-error"
        />
        <p className="field-hint" id="description-hint">
          Outline your objectives, current stage and the support you are looking
          for. 20–5,000 characters.
        </p>
        <p className="field-error" id="description-error">
          {errors.description?.[0]}
        </p>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="checkbox-label">
        <input
          type="checkbox"
          name="consent"
          required
          aria-invalid={!!errors.consent}
          aria-describedby="consent-error"
        />
        <span>I agree to Greensolve contacting me about this enquiry.</span>
      </label>
      <p className="field-error" id="consent-error">
        {errors.consent?.[0]}
      </p>
      <p className="field-hint">
        {enabled
          ? "The details you submit are sent to Greensolve by email and used to respond to this project enquiry. Avoid including sensitive documents."
          : "Your details stay in this form until you leave the page. Downloaded drafts are saved only on your device."}
      </p>
      <div className="form-actions">
        {enabled ? (
          <button
            className="button button-green"
            disabled={status === "pending"}
            type="submit"
          >
            {status === "pending" ? (
              <LoaderCircle className="spinner" size={18} />
            ) : status === "success" ? (
              <Check size={18} />
            ) : null}
            Send project enquiry
          </button>
        ) : (
          <button
            className="button button-green"
            type="button"
            onClick={download}
          >
            <Download size={18} />
            Download enquiry draft
          </button>
        )}
      </div>
      <div
        className={`form-feedback ${status}`}
        ref={feedback}
        tabIndex={-1}
        role={status === "error" ? "alert" : "status"}
        aria-live="polite"
      >
        {message}
      </div>
    </form>
  );
}
