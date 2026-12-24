"use client";

import { useEffect, useState, type FormEvent } from "react";
import { clinic, services, whatsappLink } from "@/data/site";
import "./booking.css";

const NOT_SURE = "Not sure — please guide me";

// Service-card links look like:
// "…mujhe appointment chahiye — Root Canal Treatment (Rashid Dental Clinic)…"
// This pulls the treatment name back out.
function treatmentFromMessage(text: string): string {
  const match = text.match(/appointment chahiye\s*—\s*([^(]+?)\s*\(/);
  if (!match) return "";
  const found = match[1].trim();
  if (!found || found === clinic.name) return "";
  return found;
}

export function BookingDialog() {
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false);
  const [treatment, setTreatment] = useState("");
  const [name, setName] = useState("");
  const [problem, setProblem] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");

  // Catch clicks on every "booking" WhatsApp link and open the form instead.
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      if (!href.includes("wa.me")) return;

      let text = "";
      try {
        text = new URL(href).searchParams.get("text") ?? "";
      } catch {
        return;
      }
      if (!text.includes("appointment chahiye")) return;

      event.preventDefault();
      event.stopPropagation();

      const preset = treatmentFromMessage(text);
      setTreatment(preset);
      setLocked(Boolean(preset));
      setName("");
      setProblem("");
      setDetails("");
      setError("");
      setOpen(true);
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  // Escape closes the dialog; lock page scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open) return null;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!treatment) {
      setError("Please choose a treatment.");
      return;
    }
    if (!name.trim() || !problem.trim()) {
      setError("Please enter your name and problem.");
      return;
    }

    const message = [
      `Assalam o Alaikum, mujhe appointment chahiye — ${treatment} (${clinic.name}).`,
      "",
      `Mera naam: ${name.trim()}`,
      `Problem: ${problem.trim()}`,
      `Details: ${details.trim() || "—"}`,
    ].join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  return (
    <div
      className="bk-overlay"
      role="presentation"
      onClick={() => setOpen(false)}
    >
      <div
        className="bk-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bk-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="bk-close"
          aria-label="Close"
          onClick={() => setOpen(false)}
        >
          ×
        </button>

        <p className="bk-eyebrow">Book on WhatsApp</p>
        <h2 className="bk-title" id="bk-title">
          {treatment ? treatment : "Book your appointment"}
        </h2>
        <p className="bk-sub">
          Fill in your details. WhatsApp will open with your message ready —
          just press send.
        </p>

        <form className="bk-form" onSubmit={submit} noValidate>
          {!locked && (
            <label className="bk-field">
              <span className="bk-label">Treatment *</span>
              <select
                className="bk-input"
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                autoFocus
              >
                <option value="">Choose a treatment…</option>
                {services.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value={NOT_SURE}>{NOT_SURE}</option>
              </select>
            </label>
          )}

          <label className="bk-field">
            <span className="bk-label">Your name *</span>
            <input
              className="bk-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ali Ahmed"
              autoFocus={locked}
            />
          </label>

          <label className="bk-field">
            <span className="bk-label">Problem / illness *</span>
            <input
              className="bk-input"
              type="text"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="e.g. Tooth pain, cavity, bleeding gums"
            />
          </label>

          <label className="bk-field">
            <span className="bk-label">Description (optional)</span>
            <textarea
              className="bk-input bk-textarea"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Anything else the clinic should know — since when, which tooth, etc."
            />
          </label>

          {error && <p className="bk-error">{error}</p>}

          <div className="bk-actions">
            <button
              type="button"
              className="bk-btn-ghost"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="bk-btn-wa">
              Book on WhatsApp
            </button>
          </div>
        </form>

        <p className="bk-note">
          Your details are not stored on this website — they go straight into
          WhatsApp.
        </p>
      </div>
    </div>
  );
}
