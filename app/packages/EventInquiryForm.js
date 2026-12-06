"use client";

import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  eventLocation: "",
  guestCount: "",
  preferredPackage: "",
  requests: "",
};

const EVENT_TYPES = ["Wedding", "Bridal shower / celebration", "Corporate event", "Private party", "Other"];

export default function EventInquiryForm({ packageOptions }) {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  function onChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, type: "event" }),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus({ type: "error", text: data.error || "Unable to send your inquiry right now." });
        return;
      }

      setSent(true);
    } catch {
      setStatus({ type: "error", text: "Network error. Please try again in a moment." });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (sent) {
    return (
      <section className="contact-form contact-success" role="status" aria-live="polite">
        <div className="contact-success-icon" aria-hidden="true">✓</div>
        <h2 className="contact-success-title">Inquiry sent</h2>
        <p className="contact-success-text">
          Thanks, {formData.name.split(" ")[0] || "friend"}! We&apos;ll be in touch soon about your event.
        </p>
      </section>
    );
  }

  return (
    <form className="contact-form inquiry-form" aria-label="Event inquiry form" onSubmit={onSubmit}>
      <div className="two-col">
        <div>
          <label htmlFor="inq-name">Name</label>
          <input id="inq-name" name="name" type="text" value={formData.name} onChange={onChange} required />
        </div>
        <div>
          <label htmlFor="inq-email">Email</label>
          <input id="inq-email" name="email" type="email" value={formData.email} onChange={onChange} required />
        </div>
        <div>
          <label htmlFor="inq-phone">Phone (optional)</label>
          <input id="inq-phone" name="phone" type="tel" value={formData.phone} onChange={onChange} />
        </div>
        <div>
          <label htmlFor="inq-type">Event type</label>
          <select id="inq-type" name="eventType" value={formData.eventType} onChange={onChange} required>
            <option value="">Select one…</option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="inq-date">Event date</label>
          <input id="inq-date" name="eventDate" type="date" value={formData.eventDate} onChange={onChange} required />
        </div>
        <div>
          <label htmlFor="inq-location">Event location</label>
          <input id="inq-location" name="eventLocation" type="text" placeholder="City or venue" value={formData.eventLocation} onChange={onChange} required />
        </div>
        <div>
          <label htmlFor="inq-guests">Estimated guest count</label>
          <input id="inq-guests" name="guestCount" type="number" min="1" value={formData.guestCount} onChange={onChange} required />
        </div>
        <div>
          <label htmlFor="inq-package">Preferred package</label>
          <select id="inq-package" name="preferredPackage" value={formData.preferredPackage} onChange={onChange}>
            <option value="">Not sure yet</option>
            {packageOptions.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
            <option value="Custom package">Custom package</option>
          </select>
        </div>
      </div>

      <label htmlFor="inq-requests">Special requests</label>
      <textarea id="inq-requests" name="requests" rows={4} placeholder="Signature drinks, timing, anything else we should know…" value={formData.requests} onChange={onChange} />

      <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Inquire About Your Event"}
      </button>

      {status.text ? <p className={`form-status ${status.type}`}>{status.text}</p> : null}
    </form>
  );
}
