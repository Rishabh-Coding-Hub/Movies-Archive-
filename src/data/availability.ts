import type { Availability, OfferType } from "./types";

export const countries = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "IN", name: "India" },
  { code: "JP", name: "Japan" },
  { code: "FR", name: "France" },
  { code: "KR", name: "South Korea" },
  { code: "DE", name: "Germany" },
  { code: "BR", name: "Brazil" },
  { code: "AU", name: "Australia" },
  { code: "CA", name: "Canada" },
  { code: "XX", name: "Other territory" },
] as const;

export type CountryCode = (typeof countries)[number]["code"];

const SAMPLE_PREPARED = "23 December 2026";

/**
 * Explicit sample rows only. Missing keys are "unknown", never copied
 * from another country. These are not a live watch-provider feed.
 */
const samples: Record<string, Partial<Record<CountryCode, Availability>>> = {
  "the-godfather": {
    US: {
      state: "offers",
      offers: [
        { provider: "Paramount+", type: "subscription" },
        { provider: "Apple TV", type: "rent" },
        { provider: "Apple TV", type: "buy" },
      ],
    },
    GB: {
      state: "offers",
      offers: [
        { provider: "Paramount+", type: "subscription" },
        { provider: "Prime Video", type: "rent" },
      ],
    },
    IN: {
      state: "offers",
      offers: [
        { provider: "Prime Video", type: "rent" },
        { provider: "Apple TV", type: "buy" },
      ],
    },
    JP: { state: "none" },
  },
  parasite: {
    KR: {
      state: "offers",
      offers: [
        { provider: "TVING", type: "subscription" },
        { provider: "Wavve", type: "subscription" },
      ],
    },
    US: {
      state: "offers",
      offers: [
        { provider: "Max", type: "subscription" },
        { provider: "Apple TV", type: "rent" },
      ],
    },
    JP: {
      state: "offers",
      offers: [{ provider: "U-NEXT", type: "subscription" }],
    },
    IN: { state: "none" },
  },
  dangal: {
    IN: {
      state: "offers",
      offers: [
        { provider: "Netflix", type: "subscription" },
        { provider: "JioHotstar", type: "subscription" },
      ],
    },
    US: {
      state: "offers",
      offers: [
        { provider: "Netflix", type: "subscription" },
        { provider: "Prime Video", type: "rent" },
      ],
    },
    GB: { state: "none" },
    FR: { state: "unknown" },
  },
  rrr: {
    IN: {
      state: "offers",
      offers: [
        { provider: "Netflix", type: "subscription" },
        { provider: "ZEE5", type: "subscription" },
      ],
    },
    US: {
      state: "offers",
      offers: [{ provider: "Netflix", type: "subscription" }],
    },
    JP: { state: "none" },
    GB: {
      state: "offers",
      offers: [{ provider: "Prime Video", type: "rent" }],
    },
  },
  "spirited-away": {
    JP: {
      state: "offers",
      offers: [{ provider: "Netflix", type: "subscription" }],
    },
    US: {
      state: "offers",
      offers: [
        { provider: "Max", type: "subscription" },
        { provider: "Apple TV", type: "buy" },
      ],
    },
    GB: {
      state: "offers",
      offers: [{ provider: "Netflix", type: "subscription" }],
    },
    IN: { state: "unknown" },
  },
  "a-trip-to-the-moon": {
    FR: {
      state: "offers",
      offers: [{ provider: "Public-domain archive copy", type: "free" }],
    },
    US: {
      state: "offers",
      offers: [{ provider: "Public-domain archive copy", type: "free" }],
    },
  },
  "pather-panchali": {
    IN: {
      state: "offers",
      offers: [{ provider: "Public-domain or repertory copy", type: "free" }],
    },
    US: { state: "none" },
    GB: {
      state: "offers",
      offers: [{ provider: "BFI Player", type: "subscription" }],
    },
  },
};

export function lookupAvailability(slug: string, country: string): Availability | "unsupported" {
  if (country === "XX") return "unsupported";
  const row = samples[slug]?.[country as CountryCode];
  if (!row) return { state: "unknown" };
  return row;
}

export const samplePreparedLabel = SAMPLE_PREPARED;

export const offerTypeLabel: Record<OfferType, string> = {
  subscription: "Subscription",
  free: "Free",
  rent: "Rent",
  buy: "Buy",
};

export function countryName(code: string) {
  return countries.find((country) => country.code === code)?.name ?? "Unknown territory";
}

export function suggestCountryFromLanguage(language: string) {
  const region = language.split("-")[1]?.toUpperCase();
  if (region && countries.some((country) => country.code === region)) return region;
  const lang = language.toLowerCase();
  if (lang.startsWith("ja")) return "JP";
  if (lang.startsWith("ko")) return "KR";
  if (lang.startsWith("fr")) return "FR";
  if (lang.startsWith("de")) return "DE";
  if (lang.startsWith("pt")) return "BR";
  return "US";
}
