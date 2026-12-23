export type Tone = "1" | "2" | "3" | "4" | "5" | "6";

export type CastMember = {
  name: string;
  character?: string;
  slug?: string;
};

export type Movie = {
  slug: string;
  title: string;
  originalTitle?: string;
  year: number;
  releaseDate: string;
  releaseLabel: string;
  runtimeLabel: string;
  genres: string[];
  countries: string[];
  languages: string[];
  synopsis: string;
  directorSlugs: string[];
  writers: string[];
  producers: string[];
  cast: CastMember[];
  supporting: CastMember[];
  companies: string[];
  budget: string;
  boxOffice: string;
  awards: string[];
  similar: string[];
  decade: string;
  tone: Tone;
  rails: Array<"popular" | "classics" | "indian" | "international" | "spotlight">;
  productionNote?: string;
  trailerLabel?: string;
};

export type Person = {
  slug: string;
  name: string;
  roles: string[];
  born?: string;
  died?: string;
  origin?: string;
  summary: string;
  bio: string[];
};

export type Story = {
  slug: string;
  kind: "history" | "journal";
  title: string;
  kicker: string;
  dek: string;
  date: string;
  updated: string;
  author: string;
  paragraphs: string[];
  sources: string[];
  relatedMovies: string[];
  relatedDecades: string[];
};

export type Decade = {
  id: string;
  label: string;
  span: string;
  summary: string;
  innovations: string[];
  events: Array<{ year: string; text: string }>;
  storySlug?: string;
};

export type TodayNote = {
  id: string;
  kind: "Release" | "Birthday" | "Remembrance";
  title: string;
  detail: string;
  href?: string;
};

export type OfferType = "subscription" | "free" | "rent" | "buy";

export type SampleOffer = {
  provider: string;
  type: OfferType;
};

export type Availability =
  | { state: "unknown" }
  | { state: "none" }
  | { state: "offers"; offers: SampleOffer[] };
