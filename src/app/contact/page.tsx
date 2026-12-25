import type { Metadata } from "next";
import { CtaBand } from "@/components/Chrome";
import { clinic, whatsappLink } from "@/data/site";
import "../tier-a.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Rashid Dental Clinic in Karachi — address, timings, phone, email and WhatsApp.",
};

const questionMessage =
  "Assalam o Alaikum, mujhe clinic ke baare mein maloom karna tha.";

export default function ContactPage() {
  const phoneHref = `tel:${clinic.phoneDisplay.replace(/[^\d+]/g, "")}`;

  return (
    <>
      <section className="ta-page">
        <div className="ta-wrap">
          <header className="ta-hero">
            <p className="ta-eyebrow">Contact</p>
            <h1 className="ta-title">
              We&apos;re here to <em>help.</em>
            </h1>
            <p className="ta-lead">
              Have a question about fees, directions or a treatment? Send a
              WhatsApp message or call the clinic during working hours.
            </p>
          </header>

          <div className="ta-contact-grid">
            <article className="ta-contact-card">
              <p className="ta-contact-label">Address</p>
              <h2>Visit the clinic</h2>
              <p>{clinic.address}</p>
            </article>

            <article className="ta-contact-card">
              <p className="ta-contact-label">Timings</p>
              <h2>Opening hours</h2>
              <p>{clinic.timings}</p>
            </article>

            <article className="ta-contact-card">
              <p className="ta-contact-label">Call us</p>
              <h2>Speak to the clinic</h2>
              <p>
                <a href={phoneHref}>{clinic.phoneDisplay}</a>
              </p>
            </article>

            <article className="ta-contact-card">
              <p className="ta-contact-label">Email</p>
              <h2>Send an email</h2>
              <p>
                <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
              </p>
            </article>
          </div>

          <div className="ta-contact-actions">
            <a
              className="ta-btn ta-btn-wa"
              href={whatsappLink(questionMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on WhatsApp
            </a>
            <a className="ta-btn ta-btn-ghost" href={phoneHref}>
              Call clinic
            </a>
          </div>

          <div
            className="ta-map-placeholder"
            role="img"
            aria-label="Clinic location map placeholder"
          >
            <strong>Map coming soon</strong>
            <span>
              The exact clinic address will be confirmed by Dr. Fahad, then a
              live map will be added here.
            </span>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
