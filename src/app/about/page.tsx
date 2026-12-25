import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/Chrome";
import { clinic, whatsappLink } from "@/data/site";
import "../tier-a.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Dr. Fahad, Dental Surgeon at Rashid Dental Clinic in Karachi. Honest advice, strict sterilisation and time for every patient.",
};

export default function AboutPage() {
  return (
    <>
      <section className="ta-page">
        <div className="ta-wrap">
          <div className="ta-about-grid">
            <div
              className="ta-portrait"
              aria-label="Photo of Dr. Fahad coming soon"
            >
              <span className="ta-portrait-monogram" aria-hidden="true">
                DF
              </span>
              <span className="ta-portrait-caption">
                Photo of Dr. Fahad — coming soon
              </span>
            </div>

            <div className="ta-about-copy">
              <p className="ta-eyebrow">About the clinic</p>
              <h1 className="ta-title">
                Meet <em>Dr. Fahad.</em>
              </h1>
              <p className="ta-about-role">
                {clinic.doctor} · {clinic.qualification} · {clinic.city}
              </p>
              <p>
                {clinic.name} is built around a simple idea: patients deserve
                honest advice and treatment they can understand. Dr. Fahad takes
                time to explain what is happening, what options are available
                and what it will cost before any procedure begins.
              </p>
              <p>
                Whether you are coming for a routine clean-up or a complex
                treatment, the clinic focuses on saving natural teeth wherever
                possible and making every visit calm, clean and comfortable.
              </p>

              <div className="ta-chips" aria-label="Clinic values">
                <span className="ta-chip">Gentle care</span>
                <span className="ta-chip">Strict sterilisation</span>
                <span className="ta-chip">Kids welcome</span>
                <span className="ta-chip">Transparent pricing</span>
              </div>

              <div className="ta-hours">
                <p className="ta-hours-label">Clinic hours</p>
                <p className="ta-hours-value">{clinic.timings}</p>
              </div>

              <div className="ta-actions">
                <a
                  className="ta-btn ta-btn-wa"
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book on WhatsApp
                </a>
                <Link className="ta-btn ta-btn-ghost" href="/gallery">
                  See the clinic
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
