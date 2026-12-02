"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "./data";
import Arrow from "./Arrow";

type QuoteModalProps = { open: boolean; onClose: () => void; onSuccess: () => void };

export default function QuoteModal({ open, onClose, onSuccess }: QuoteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus("");
    const form = event.currentTarget;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "We couldn’t send your request.");
      form.reset();
      onClose();
      onSuccess();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "We couldn’t send your request. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <dialog
      className="quote-dialog"
      ref={dialogRef}
      aria-labelledby="quote-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === dialogRef.current) onClose(); }}
    >
      <div className="quote-dialog-head"><div><span className="micro-label">BUILDKIT / PROJECT ENQUIRY</span><h2 id="quote-title">Tell us what<br />you’re building.</h2></div><button type="button" className="quote-close" onClick={onClose} aria-label="Close quote form">×</button></div>
      <p className="quote-intro">Share a few details. We’ll follow up to understand the project and discuss next steps.</p>
      <form className="quote-form" onSubmit={handleSubmit}>
        <div className="quote-form-row">
          <label>Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="Name" /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@company.com" /></label>
        </div>
        <div className="quote-form-row">
          <label>Company <span>(optional)</span><input name="company" autoComplete="organization" maxLength={120} placeholder="Company name" /></label>
          <label>Phone <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Phone number" /></label>
        </div>
        <div className="quote-form-row">
          <label>Service
            <select name="service" defaultValue=""><option value="">Choose a service</option>{services.map(({ title }) => <option key={title} value={title}>{title}</option>)}
            </select>
          </label>
          <label>Estimated budget <span>(optional)</span>
            <select name="budget" defaultValue=""><option value="">Choose a range</option><option>Under ₹5 lakh</option><option>₹5–15 lakh</option><option>₹15–40 lakh</option><option>₹40 lakh+</option><option>Let’s discuss</option></select>
          </label>
        </div>
        <label>Project details<textarea name="message" required minLength={10} maxLength={4000} rows={4} placeholder="What are you looking to build?" /></label>
        <div className="quote-form-submit"><button className="button button-dark" disabled={sending}>{sending ? "Sending…" : "Send enquiry"} <Arrow>→</Arrow></button><p className="quote-status" role="status">{status}</p></div>
      </form>
    </dialog>
  );
}
