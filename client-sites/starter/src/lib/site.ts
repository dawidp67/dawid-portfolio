// Typed access to src/content/site.json, plus small formatting helpers the pages share.
// Last changed: 2026-12-04

import data from "../content/site.json";

export type Day = { day: string; open: string | null; close: string | null };
export const site = data as typeof data & { hours: Day[] };

/** "17:30" -> "5:30 PM", "09:00" -> "9 AM" */
export function time12(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, "0")} ${suffix}` : `${hour} ${suffix}`;
}

export function hoursText(d: Day): string {
  return d.open && d.close ? `${time12(d.open)} – ${time12(d.close)}` : "Closed";
}

/** Open days grouped: "Mon–Fri 9 AM – 5 PM · Sat 10 AM – 2 PM". Closed days are left out. */
export function hoursSummary(): string {
  const groups: { from: string; to: string; text: string }[] = [];
  for (const d of site.hours) {
    const text = d.open && d.close ? hoursText(d) : "";
    const last = groups.at(-1);
    if (last && last.text === text) last.to = d.day;
    else groups.push({ from: d.day, to: d.day, text });
  }
  const short = (day: string) => day.slice(0, 3);
  return groups
    .filter((g) => g.text)
    .map((g) => `${short(g.from)}${g.from === g.to ? "" : "–" + short(g.to)} ${g.text}`)
    .join(" · ");
}

/** "(847) 555-0100" -> "+18475550100" for tel: links */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits.length === 10 ? "1" + digits : digits}`;
}

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

/** LocalBusiness structured data. Must match the Google Business Profile exactly. */
export function jsonLd(): string {
  const ld = {
    "@context": "https://schema.org",
    "@type": site.schemaType,
    name: site.name,
    url: site.url,
    description: site.description,
    telephone: site.phone,
    email: site.email,
    image: new URL("/og.png", site.url).href,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: "US",
    },
    openingHoursSpecification: site.hours
      .filter((d) => d.open && d.close)
      .map((d) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: d.day, opens: d.open, closes: d.close })),
    sameAs: [site.social.instagram, site.social.facebook].filter(Boolean),
  };
  // Escape "<" so a value can never close the script tag.
  return JSON.stringify(ld).replace(/</g, "\\u003c");
}
