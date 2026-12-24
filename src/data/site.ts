// =========================================================
// Rashid Dental Clinic — clinic details live here.
// Anything marked TODO is a placeholder until Dr. Fahad
// sends the real information.
// =========================================================

export const clinic = {
  name: "Rashid Dental Clinic",
  doctor: "Dr. Fahad",
  qualification: "Dental Surgeon", // TODO: confirm full qualification (e.g. BDS)
  city: "Karachi",
  address: "Karachi — exact clinic address to be added", // TODO: street address
  phoneDisplay: "+92 3XX XXXXXXX", // TODO: clinic phone / landline
  // WhatsApp number in international format, digits only, no "+" or spaces.
  // Example: "923001234567". Leave empty until Dr. Fahad shares the number.
  whatsappNumber: "",
  email: "clinic@example.com", // TODO
  timings: "Mon – Sat: 11:00 AM – 2:00 PM · 5:00 PM – 9:00 PM", // TODO: confirm
};

export const defaultWhatsAppMessage = `Assalam o Alaikum, mujhe appointment chahiye — ${clinic.name}. Mera naam: `;

// Opens WhatsApp with a ready-written message.
// While whatsappNumber is empty, WhatsApp simply asks who to send it to.
export function whatsappLink(message: string = defaultWhatsAppMessage): string {
  const text = encodeURIComponent(message);
  return clinic.whatsappNumber
    ? `https://wa.me/${clinic.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export type Service = {
  name: string;
  blurb: string;
};

// Eight treatments — the first four are featured on the Home page.
// Wording to be confirmed against Dr. Fahad's actual services list.
export const services: Service[] = [
  {
    name: "Root Canal Treatment",
    blurb: "Deep tooth pain or infection? We save your natural tooth — usually in 1–2 visits.",
  },
  {
    name: "Dental Braces & Alignment",
    blurb: "Crooked or gapped teeth, fixed with braces or clear aligners. Options and total cost explained upfront.",
  },
  {
    name: "Teeth Whitening",
    blurb: "In-clinic cleaning and whitening for a visibly brighter smile — done safely by a dentist.",
  },
  {
    name: "Dental Implants",
    blurb: "A permanent, natural-looking replacement for a missing tooth.",
  },
  {
    name: "Scaling & Polishing",
    blurb: "Removes hardened tartar and stains, keeps gums healthy. Recommended every 6 months.",
  },
  {
    name: "Children's Dentistry",
    blurb: "Gentle, patient care for kids — check-ups, fillings and fluoride in a calm, friendly way.",
  },
  {
    name: "Crowns & Bridges",
    blurb: "Strong, natural-looking caps and bridges for damaged or missing teeth.",
  },
  {
    name: "Emergency Dental Care",
    blurb: "Sudden pain, broken tooth or swelling? Call us — priority slots kept free for urgent cases.",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];
