import { createContext, useContext, useEffect, useState } from "react";

const translations = {
  en: {
    "nav.work": "Work",
    "nav.manifesto": "Manifesto",
    "nav.services": "Services",
    "nav.book": "Book",
    "hero.overline": "Nora's Photography — Est. 2026",
    "hero.sub": "Weddings, portraits and editorial stories — photographed in black & white, remembered forever.",
    "hero.book": "Book a shoot",
    "hero.work": "View work →",
    "hero.scroll": "Scroll",
    "marquee.items": ["Nora's Photography", "Weddings", "Editorial", "Portraits", "Est. 2026"],
    "manifesto.label": "The Manifesto",
    "manifesto.chapters": [
      { n: "01", title: "Light is honest.", body: "I don't chase perfection. I wait for the second before it — the glance, the held breath, the almost." },
      { n: "02", title: "Romance, unposed.", body: "Nothing staged, nothing rehearsed. The way your hand found theirs — that is the photograph." },
      { n: "03", title: "Pure, forever.", body: "Black and white, because colour fades from memory. Truth doesn't." },
    ],
    "gallery.title": "Selected Work",
    "gallery.range": "2023 — 2026",
    "gallery.works": [
      { caption: "Vows — Lake Como", tag: "Wedding" },
      { caption: "Her — Studio Session", tag: "Portrait" },
      { caption: "The Veil — Tuscany", tag: "Wedding" },
      { caption: "Gaze — Editorial", tag: "Editorial" },
    ],
    "services.label": "Services & Prices",
    "services.items": [
      { name: "Weddings", price: "from €1,800", desc: "Full-day coverage, second photographer optional, hand-edited gallery." },
      { name: "Portraits", price: "from €250", desc: "Studio or on location. One hour, fifteen retouched frames." },
      { name: "Events", price: "from €600", desc: "Up to four hours of candid, documentary coverage." },
      { name: "Editorial", price: "on request", desc: "Concept-driven stories for brands and magazines." },
    ],
    "booking.label": "Book a shoot",
    "booking.heading1": "Let's make",
    "booking.heading2": "something",
    "booking.heading3": "pure.",
    "booking.intro": "Tell me about your date, your story, your idea. Every enquiry is answered personally — usually within 48 hours.",
    "booking.name": "Your name",
    "booking.namePh": "Jane & John",
    "booking.email": "Email",
    "booking.emailPh": "you@example.com",
    "booking.service": "Service",
    "booking.servicePh": "Select a service",
    "booking.date": "Preferred date",
    "booking.story": "Your story",
    "booking.storyPh": "Where, when, who — and what it means to you.",
    "booking.submit": "Send booking request",
    "booking.sending": "Sending…",
    "booking.thankYou": "Thank you,",
    "booking.successA": "Your request for a",
    "booking.successB": " shoot on",
    "booking.successC": " is in. I'll write back to",
    "booking.successD": " shortly.",
    "booking.toastSuccess": "Booking request sent — Nora will reply within 48 hours.",
    "booking.toastError": "Something went wrong. Please email us directly.",
    "footer.rights": "© 2026 Nora's Photography",
    "footer.contact": "CONTACT",
    "footer.tagline": "Romance. Pure.",
  },
  de: {
    "nav.work": "Arbeiten",
    "nav.manifesto": "Manifest",
    "nav.services": "Leistungen",
    "nav.book": "Buchen",
    "hero.overline": "Nora's Photography — seit 2026",
    "hero.sub": "Hochzeiten, Porträts und editoriale Geschichten — in Schwarz-Weiß fotografiert, für immer in Erinnerung.",
    "hero.book": "Shooting buchen",
    "hero.work": "Arbeiten ansehen →",
    "hero.scroll": "Scrollen",
    "marquee.items": ["Nora's Photography", "Hochzeiten", "Editorial", "Porträts", "Seit 2026"],
    "manifesto.label": "Das Manifest",
    "manifesto.chapters": [
      { n: "01", title: "Licht ist ehrlich.", body: "Ich jage nicht der Perfektion hinterher. Ich warte auf die Sekunde davor — der Blick, der angehaltene Atem, das Beinahe." },
      { n: "02", title: "Romantik, ungestellt.", body: "Nichts inszeniert, nichts einstudiert. Wie deine Hand ihre fand — das ist das Foto." },
      { n: "03", title: "Pur, für immer.", body: "Schwarz und weiß, denn Farben verblassen in der Erinnerung. Die Wahrheit nicht." },
    ],
    "gallery.title": "Ausgewählte Arbeiten",
    "gallery.range": "2023 — 2026",
    "gallery.works": [
      { caption: "Gelübde — Lago di Como", tag: "Hochzeit" },
      { caption: "Sie — Studiosession", tag: "Porträt" },
      { caption: "Der Schleier — Toskana", tag: "Hochzeit" },
      { caption: "Der Blick — Editorial", tag: "Editorial" },
    ],
    "services.label": "Leistungen & Preise",
    "services.items": [
      { name: "Hochzeiten", price: "ab 1.800 €", desc: "Ganztägige Begleitung, zweite Fotografin optional, handbearbeitete Galerie." },
      { name: "Porträts", price: "ab 250 €", desc: "Im Studio oder on Location. Eine Stunde, fünfzehn retuschierte Bilder." },
      { name: "Events", price: "ab 600 €", desc: "Bis zu vier Stunden ungestellte, dokumentarische Begleitung." },
      { name: "Editorial", price: "auf Anfrage", desc: "Konzeptstarke Geschichten für Marken und Magazine." },
    ],
    "booking.label": "Shooting buchen",
    "booking.heading1": "Lass uns",
    "booking.heading2": "etwas",
    "booking.heading3": "Pures.",
    "booking.intro": "Erzähl mir von deinem Datum, deiner Geschichte, deiner Idee. Jede Anfrage wird persönlich beantwortet — meist innerhalb von 48 Stunden.",
    "booking.name": "Dein Name",
    "booking.namePh": "Jana & Jonas",
    "booking.email": "E-Mail",
    "booking.emailPh": "du@beispiel.de",
    "booking.service": "Leistung",
    "booking.servicePh": "Leistung wählen",
    "booking.date": "Wunschdatum",
    "booking.story": "Deine Geschichte",
    "booking.storyPh": "Wo, wann, wer — und was es dir bedeutet.",
    "booking.submit": "Anfrage senden",
    "booking.sending": "Wird gesendet…",
    "booking.thankYou": "Danke,",
    "booking.successA": "Deine Anfrage für ein",
    "booking.successB": "-Shooting am",
    "booking.successC": " ist eingegangen. Ich melde mich in Kürze bei",
    "booking.successD": ".",
    "booking.toastSuccess": "Buchungsanfrage gesendet — Nora antwortet innerhalb von 48 Stunden.",
    "booking.toastError": "Etwas ist schiefgelaufen. Bitte schreib uns direkt per E-Mail.",
    "footer.rights": "© 2026 Nora's Photography",
    "footer.contact": "KONTAKT",
    "footer.tagline": "Romantik. Pur.",
  },
};

const LangContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("nora-lang") || "en");

  useEffect(() => {
    localStorage.setItem("nora-lang", lang);
  }, [lang]);

  const t = (key) => translations[lang][key] ?? translations.en[key] ?? key;

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
