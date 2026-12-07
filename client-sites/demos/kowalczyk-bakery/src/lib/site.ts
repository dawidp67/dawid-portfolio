// Typed access to src/content/site.json (facts) and en.json / pl.json (words), plus the helpers every page
// shares: the route map for the EN | PL switch, hours, prices and dates formatted per language.
// Last changed: 2026-12-07

import data from "../content/site.json";
import en from "../content/en.json";
import pl from "../content/pl.json";

export type Lang = "en" | "pl";
export type Day = { day: number; open: string | null; close: string | null };
export type PhotoId = keyof typeof data.photos;
export type PageId = "home" | "about" | "menu" | "gallery" | "contact" | "privacy";

export const site = data as typeof data & { hours: Day[] };
export const copy = { en, pl } as const;
export type Copy = typeof en;

/** Same page in each language. The EN | PL switch and the hreflang links come from here. */
export const routes: Record<PageId, Record<Lang, string>> = {
  home: { en: "/", pl: "/pl" },
  about: { en: "/about", pl: "/pl/o-nas" },
  menu: { en: "/menu", pl: "/pl/menu" },
  gallery: { en: "/gallery", pl: "/pl/galeria" },
  contact: { en: "/contact", pl: "/pl/kontakt" },
  privacy: { en: "/privacy", pl: "/pl/prywatnosc" },
};

/** Replace {name} placeholders in a copy string. */
export function fill(text: string, vars: Record<string, string> = {}): string {
  return text.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

/** "06:30" -> "6:30 AM" (en) or "6:30" (pl). Whole hours drop the minutes in English: "6 AM".
 *  A non-breaking space keeps "6:30" and "AM" on one line. */
export function time(t: string, lang: Lang): string {
  const [h, m] = t.split(":").map(Number);
  if (lang === "pl") return `${h}:${String(m).padStart(2, "0")}`;
  const hour = h % 12 || 12;
  const suffix = h >= 12 ? "PM" : "AM";
  return m ? `${hour}:${String(m).padStart(2, "0")}\u00a0${suffix}` : `${hour}\u00a0${suffix}`;
}

export function range(open: string, close: string, lang: Lang): string {
  // Non-breaking spaces keep "6 AM – 2 PM" on one line.
  return lang === "pl" ? `${time(open, lang)}–${time(close, lang)}` : `${time(open, lang)}\u00a0–\u00a0${time(close, lang)}`;
}

export function hoursText(d: Day, lang: Lang): string {
  return d.open && d.close ? range(d.open, d.close, lang) : copy[lang].closed;
}

/** Open days grouped: "Tue–Sat 6 AM – 2 PM". Closed days are left out. */
export function hoursSummary(lang: Lang): string {
  const groups: { from: number; to: number; text: string }[] = [];
  for (const d of site.hours) {
    const text = d.open && d.close ? range(d.open, d.close, lang) : "";
    const last = groups.at(-1);
    if (last && last.text === text) last.to = d.day;
    else groups.push({ from: d.day, to: d.day, text });
  }
  const short = (n: number) => copy[lang].daysShort[n];
  return groups
    .filter((g) => g.text)
    .map((g) => `${short(g.from)}${g.from === g.to ? "" : "–" + short(g.to)} ${g.text}`)
    .join(" · ");
}

/** "Tuesday to Saturday, 6:30 AM – 1:30 PM" for Square pickup. */
export function pickupText(lang: Lang): string {
  const p = site.pickup;
  return fill(copy[lang].pickupDays, {
    from: copy[lang].daysGen[p.fromDay],
    to: copy[lang].daysGen[p.toDay],
    time: range(p.open, p.close, lang),
  });
}

/** Opening days and hours in words: "Tuesday to Saturday, 6 AM – 2 PM" / "od wtorku do soboty, 6:00–14:00".
 *  Uses the first and last open day of the week (Monday first) and the first open day's hours. */
export function openText(lang: Lang): string {
  const week = [1, 2, 3, 4, 5, 6, 0].map((n) => site.hours.find((d) => d.day === n)!).filter((d) => d.open && d.close);
  if (!week.length) return "";
  const first = week[0];
  const last = week[week.length - 1];
  return fill(copy[lang].pickupDays, {
    from: copy[lang].daysGen[first.day],
    to: copy[lang].daysGen[last.day],
    time: range(first.open!, first.close!, lang),
  });
}

/** Fat Tuesday date: "Tuesday, February 9" / "wtorek, 9 lutego". */
export function longDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "pl" ? "pl-PL" : "en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso + "T12:00:00Z"));
}

/** Date with the year, no weekday: "February 9, 2027" / "9 lutego 2027". */
export function dayDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "pl" ? "pl-PL" : "en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
    .format(new Date(iso + "T12:00:00Z"))
    .replace(/ r\.$/, "");
}

/** Short date for the banner badge: "Feb 9" / "9 lut". */
export function shortDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "pl" ? "pl-PL" : "en-US", { month: "short", day: "numeric", timeZone: "UTC" })
    .format(new Date(iso + "T12:00:00Z"))
    .replace(/\.$/, "");
}

/** 2.25 -> "$2.25" (en) or "2,25 $" (pl); whole dollars drop the cents: "$14". */
export function money(n: number, lang: Lang): string {
  const s = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return lang === "pl" ? `${s.replace(".", ",")} $` : `$${s}`;
}

type MenuItem = (typeof data.menu)[number] & { price2?: number; unit2?: string };

/** "$2.25 each · $24 a dozen", "$12/lb", "Call for price". */
export function priceText(item: MenuItem, lang: Lang): string {
  const u = copy[lang].units as Record<string, string>;
  if (item.price === null) return u.call;
  const one = (p: number, unit: string) => {
    if (!unit) return money(p, lang);
    return unit === "lb" && lang === "en" ? `${money(p, lang)}${u.lb}` : `${money(p, lang)} ${u[unit]}`;
  };
  const parts = [one(item.price, item.unit)];
  if (item.price2 && item.unit2) parts.push(one(item.price2, item.unit2));
  return parts.join(" · ");
}

export const menuItem = (id: string) => site.menu.find((m) => m.id === id) as MenuItem;

/** "(847) 555-0148" -> "tel:+18475550148" */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits.length === 10 ? "1" + digits : digits}`;
}

export const street = site.address.street;
export const cityLine = `${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
export const fullAddress = `${street}, ${cityLine}`;

/**
 * Bakery structured data. Only output when site.demo is false: demo sites must not have it
 * (standard 15). Must match the Google Business Profile exactly.
 */
export function jsonLd(): string {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: site.name,
    url: site.url,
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
      .map((d) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: en.days[d.day], opens: d.open, closes: d.close })),
    sameAs: [site.social.instagram, site.social.facebook].filter(Boolean),
  };
  // Escape "<" so a value can never close the script tag.
  return JSON.stringify(ld).replace(/</g, "\\u003c");
}
