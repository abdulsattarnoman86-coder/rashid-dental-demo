"use client";

import { useEffect, useState } from "react";
import { CtaBand } from "@/components/Chrome";
import "../tier-a.css";

const items = [
  {
    title: "Reception",
    caption: "A calm, clean welcome area.",
    tone: "tone-1",
  },
  {
    title: "Waiting area",
    caption: "Comfortable seating for patients and families.",
    tone: "tone-2",
  },
  {
    title: "Treatment room",
    caption: "A bright, organised space for dental care.",
    tone: "tone-3",
  },
  {
    title: "Dental chair",
    caption: "Modern equipment for comfortable treatment.",
    tone: "tone-4",
  },
  {
    title: "Sterilisation corner",
    caption: "Strict cleaning and sterilisation for every patient.",
    tone: "tone-5",
  },
  {
    title: "Dr. Fahad at work",
    caption: "A photo of the dentist will be added soon.",
    tone: "tone-6",
  },
];

export default function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const activeItem = active === null ? null : items[active];

  return (
    <>
      <section className="ta-page">
        <div className="ta-wrap">
          <header className="ta-hero">
            <p className="ta-eyebrow">Gallery</p>
            <h1 className="ta-title">
              Inside the <em>clinic.</em>
            </h1>
            <p className="ta-lead">
              Real photos of the reception, treatment rooms and sterilisation
              area will appear here once the clinic shares them. For now these
              are placeholders.
            </p>
          </header>

          <div className="ta-gallery-grid">
            {items.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className="ta-gallery-tile"
                onClick={() => setActive(index)}
              >
                <span className={`ta-gallery-visual ${item.tone}`}>
                  <span className="ta-gallery-placeholder">
                    Photo coming soon
                  </span>
                </span>
                <span className="ta-gallery-title">{item.title}</span>
                <span className="ta-gallery-caption">{item.caption}</span>
              </button>
            ))}
          </div>

          <p className="ta-note">
            Tap any tile to enlarge. Photos will be replaced with real clinic
            pictures before the site goes live.
          </p>
        </div>
      </section>

      {activeItem && (
        <div
          className="ta-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActive(null)}
        >
          <div
            className="ta-lightbox-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="ta-lightbox-close"
              onClick={() => setActive(null)}
              aria-label="Close photo"
            >
              ×
            </button>
            <div className={`ta-lightbox-visual ${activeItem.tone}`}>
              <span className="ta-gallery-placeholder">Photo coming soon</span>
            </div>
            <h2>{activeItem.title}</h2>
            <p>{activeItem.caption}</p>
          </div>
        </div>
      )}

      <CtaBand />
    </>
  );
}
