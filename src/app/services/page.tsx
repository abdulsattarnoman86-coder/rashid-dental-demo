import type { Metadata } from "next";
import { CtaBand } from "@/components/Chrome";
import { clinic, services, whatsappLink } from "@/data/site";
import "../tier-a.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Dental treatments at Rashid Dental Clinic in Karachi — root canal, braces, whitening, implants, scaling, children's dentistry, crowns and emergency care.",
};

const descriptions: Record<string, string> = {
  "Root Canal Treatment":
    "Deep tooth pain or infection? We save your natural tooth — usually in 1–2 visits.",
  "Dental Braces & Alignment":
    "Crooked or gapped teeth, fixed with braces or clear aligners. Options and total cost explained upfront.",
  "Teeth Whitening":
    "In-clinic cleaning and whitening for a visibly brighter smile — done safely by a dentist.",
  "Dental Implants":
    "A permanent, natural-looking replacement for a missing tooth.",
  "Scaling & Polishing":
    "Professional cleaning to remove plaque, tartar and stains, keeping gums healthy and breath fresh.",
  "Children's Dentistry":
    "Gentle check-ups, fillings and preventive care for children in a calm, friendly environment.",
  "Crowns & Bridges":
    "Strong, custom-made caps and bridges to restore damaged or missing teeth.",
  "Emergency Dental Care":
    "Sudden pain, swelling or a broken tooth? Contact the clinic for an urgent assessment.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="ta-page">
        <div className="ta-wrap">
          <header className="ta-hero">
            <p className="ta-eyebrow">Our treatments</p>
            <h1 className="ta-title">
              Dental care for <em>every smile.</em>
            </h1>
            <p className="ta-lead">
              Clear advice, careful treatment and transparent pricing — from
              routine cleaning to complex dental work.
            </p>
          </header>

          <div className="ta-services-grid">
            {services.map((service, index) => (
              <article className="ta-service-card" key={service.name}>
                <span className="ta-service-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{service.name}</h2>
                <p>
                  {descriptions[service.name] ??
                    "Book an appointment to discuss this treatment with the clinic."}
                </p>
                <a
                  className="ta-service-link"
                  href={whatsappLink(
                    `Assalam o Alaikum, mujhe appointment chahiye — ${service.name} (${clinic.name}). Mera naam: `
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book on WhatsApp <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>

          <p className="ta-note">
            Not sure which treatment you need? Open the booking form from any
            “Book on WhatsApp” button and choose “Not sure — please guide me”.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
