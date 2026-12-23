import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useEffect, useState } from "react";

export type LibraryEntry = {
  saved: boolean;
  watched: boolean;
  favorite: boolean;
  rating: number | null;
  review: string;
};

export type Collection = {
  id: string;
  name: string;
  slugs: string[];
};

export type AvailabilityReport = {
  id: string;
  slug: string;
  country: string;
  note: string;
  at: string;
};

type LibraryState = {
  country: string | null;
  entries: Record<string, LibraryEntry>;
  collections: Collection[];
  reports: AvailabilityReport[];
  setCountry: (code: string) => void;
  patch: (slug: string, partial: Partial<LibraryEntry>) => void;
  addCollection: (name: string) => void;
  toggleInCollection: (collectionId: string, slug: string) => void;
  removeCollection: (collectionId: string) => void;
  addReport: (report: Omit<AvailabilityReport, "id" | "at">) => void;
};

const empty = (): LibraryEntry => ({
  saved: false,
  watched: false,
  favorite: false,
  rating: null,
  review: "",
});

export const useLibrary = create<LibraryState>()(
  persist(
    (set) => ({
      country: null,
      entries: {},
      collections: [],
      reports: [],
      setCountry: (code) => set({ country: code }),
      patch: (slug, partial) =>
        set((state) => ({
          entries: {
            ...state.entries,
            [slug]: { ...empty(), ...state.entries[slug], ...partial },
          },
        })),
      addCollection: (name) =>
        set((state) => ({
          collections: [
            ...state.collections,
            { id: `${Date.now()}`, name: name.trim(), slugs: [] },
          ],
        })),
      toggleInCollection: (collectionId, slug) =>
        set((state) => ({
          collections: state.collections.map((collection) => {
            if (collection.id !== collectionId) return collection;
            const has = collection.slugs.includes(slug);
            return {
              ...collection,
              slugs: has ? collection.slugs.filter((item) => item !== slug) : [...collection.slugs, slug],
            };
          }),
        })),
      removeCollection: (collectionId) =>
        set((state) => ({
          collections: state.collections.filter((collection) => collection.id !== collectionId),
        })),
      addReport: (report) =>
        set((state) => ({
          reports: [
            {
              ...report,
              id: `${Date.now()}`,
              at: new Date().toISOString(),
            },
            ...state.reports,
          ].slice(0, 40),
        })),
    }),
    { name: "movies-archive-library" },
  ),
);

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
