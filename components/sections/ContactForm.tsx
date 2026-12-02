"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setSending(true);
    setStatus("");
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form)),
      });
      const result = await response.json();
      setStatus(
        response.ok
          ? "Thanks for reaching out. We’ll be in touch soon."
          : (result.error ??
              "We couldn’t send your message. Please try again."),
      );
      if (response.ok) formElement.reset();
    } catch {
      setStatus("We couldn’t send your message. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label>
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Company <span className="optional">(optional)</span>
        <input name="company" autoComplete="organization" maxLength={120} />
      </label>
      <label>
        What would you like to talk about?
        <textarea
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={4000}
        />
      </label>
      <button className="button button-primary" disabled={sending}>
        {sending ? "Sending…" : "Send message"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="form-status" role="status">
        {status}
      </p>
    </form>
  );
}
