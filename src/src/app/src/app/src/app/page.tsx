"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CtaBand } from "@/components/Chrome";
import { clinic, services, whatsappLink } from "@/data/site";

const reasons = [
  {
    num: "01",
    title: "Honest advice first",
    text: "If a tooth can be saved, we save it. You'll always know what a treatment involves and what it costs before we begin.",
  },
  {
    num: "02",
    title: "Strict sterilisation",
    text: "Every instrument is sterilised for every patient. No shortcuts — the same standard for every chair, every day.",
  },
  {
    num: "03",
    title: "Time for every patient",
    text: "Appointments start on time and never feel rushed. You leave knowing exactly what is happening inside your mouth.",
  },
];

const doctorTags = [
  "Gentle care",
  "Strict sterilisation",
  "Kids welcome",
  "Transparent pricing",
];

export default function HomePage() {
  useEffect(() => {
    const reveals = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal")
    );
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const featured = services.slice(0, 4);

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              {clinic.name} · {clinic.city}
            </p>
            <h1 className="hero-title">
              Gentle dentistry for a <em>confident smile.</em>
            </h1>
            <p className="hero-lead">
              {clinic.doctor} and his team look after your teeth with honest
              advice, strict sterilisation and appointments that start on time.
            </p>
            <div className="hero-actions">
              <a
                className="btn-wa btn-lg"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book on WhatsApp
              </a>
              <Link className="btn-ghost btn-lg" href="/services">
                See services
              </Link>
            </div>
            <ul className="hero-trust">
              <li>Sterilised instruments</li>
              <li>Appointments on time</li>
              <li>Honest, clear advice</li>
            </ul>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-slip">
              <div className="hero-slip-head">
                <span className="hero-slip-mark">R</span>
                <div>
                  <p className="hero-slip-name">{clinic.name}</p>
                  <p className="hero-slip-sub">
                    {clinic.doctor} · {clinic.city}
                  </p>
                </div>
              </div>
              <div className="hero-slip-rule" />
              <p className="hero-slip-label">Next available appointment</p>
              <p className="hero-slip-time">Tomorrow · 6:00 PM</p>
              <p className="hero-slip-service">
                Consultation with {clinic.doctor}
              </p>
              <div className="hero-slip-rule" />
              <p className="hero-slip-note">
                Message on WhatsApp to book this slot.
              </p>
            </div>

            <div className="hero-chip hero-chip-a">
              <span className="hero-chip-dot" />
              Appointments on time
            </div>
            <div className="hero-chip hero-chip-b">
              {clinic.doctor} · {clinic.qualification}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- three reasons ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Why {clinic.name}</p>
            <h2 className="section-title">Dentistry without the runaround.</h2>
            <p className="section-lead">
              Three things patients tell us they notice from the very first
              visit.
            </p>
          </div>

          <div className="reasons-grid">
            {reasons.map((reason) => (
              <article className="reason-card reveal" key={reason.num}>
                <span className="reason-num">{reason.num}</span>
                <h3 className="reason-title">{reason.title}</h3>
                <p className="reason-text">{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- featured services ---------- */}
      <section className="section section-white">
        <div className="wrap">
          <div className="services-head-row reveal">
            <div>
              <p className="eyebrow">Treatments</p>
              <h2 className="section-title">Care for every smile.</h2>
            </div>
            <Link className="link-more" href="/services">
              View all services →
            </Link>
          </div>

          <div className="services-grid">
            {featured.map((service, index) => {
              const message = `Assalam o Alaikum, mujhe appointment chahiye — ${service.name} (${clinic.name}). Mera naam: `;
              return (
                <article className="srv-card reveal" key={service.name}>
                  <span className="srv-num">0{index + 1}</span>
                  <h3 className="srv-name">{service.name}</h3>
                  <p className="srv-blurb">{service.blurb}</p>
                  <a
                    className="srv-link"
                    href={whatsappLink(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book on WhatsApp <span aria-hidden="true">→</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- doctor band ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="doctor-band reveal">
            <div className="doctor-avatar">DF</div>
            <div>
              <p className="eyebrow">Meet your dentist</p>
              <h2 className="doctor-name">{clinic.doctor}</h2>
              <p className="doctor-role">
                {clinic.qualification} · {clinic.city}
              </p>
              <p className="doctor-text">
                {clinic.doctor} believes a good dentist explains before
                treating. Every visit starts with a clear explanation of the
                problem, the options and the cost — then gentle treatment with
                properly sterilised instruments.
              </p>
              <div className="doctor-tags">
                {doctorTags.map((tag) => (
                  <span className="doctor-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <Link className="btn-light" href="/about">
                More about {clinic.doctor}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
