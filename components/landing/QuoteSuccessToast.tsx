"use client";

import { useEffect } from "react";

type QuoteSuccessToastProps = { open: boolean; onClose: () => void };

export default function QuoteSuccessToast({
  open,
  onClose,
}: QuoteSuccessToastProps) {
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(onClose, 6500);
    return () => window.clearTimeout(timer);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="quote-success" role="status" aria-live="polite">
      <span className="quote-success-icon" aria-hidden="true">
        ✓
      </span>
      <div>
        <b>ENQUIRY SENT</b>
        <p>Thanks — your project details have been sent to BuildKit.</p>
      </div>
      <button type="button" onClick={onClose} aria-label="Dismiss confirmation">
        ×
      </button>
    </div>
  );
}
