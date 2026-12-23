import { getPerson, people } from "./people";
import { movies } from "./movies";
import { historyStories, journalStories, stories } from "./stories";
import type { Movie } from "./types";

export function directorNames(movie: Movie) {
  return movie.directorSlugs
    .map((slug) => getPerson(slug)?.name)
    .filter((name): name is string => Boolean(name));
}

export function moviesInDecade(decadeId: string) {
  return movies.filter((movie) => movie.decade === decadeId);
}

export function moviesOnRail(rail: Movie["rails"][number]) {
  return movies.filter((movie) => movie.rails.includes(rail));
}

export function similarMovies(movie: Movie) {
  return movie.similar
    .map((slug) => movies.find((item) => item.slug === slug))
    .filter((item): item is Movie => Boolean(item));
}

export function filmography(personSlug: string) {
  return movies.filter(
    (movie) =>
      movie.directorSlugs.includes(personSlug) ||
      movie.cast.some((member) => member.slug === personSlug) ||
      movie.supporting.some((member) => member.slug === personSlug),
  );
}

export function releasedOn(month: number, day: number) {
  return movies.filter((movie) => {
    const [, m, d] = movie.releaseDate.split("-").map(Number);
    return m === month && d === day;
  });
}

export const allGenres = [...new Set(movies.flatMap((movie) => movie.genres))].sort();
export const allCountries = [...new Set(movies.flatMap((movie) => movie.countries))].sort();
export const allLanguages = [...new Set(movies.flatMap((movie) => movie.languages))].sort();
export const allDecades = [...new Set(movies.map((movie) => movie.decade))];

export function filterMovies(input: { genre?: string; decade?: string; country?: string; language?: string; q?: string }) {
  const q = input.q?.trim().toLowerCase() ?? "";
  return movies.filter((movie) => {
    if (input.genre && !movie.genres.includes(input.genre)) return false;
    if (input.decade && movie.decade !== input.decade) return false;
    if (input.country && !movie.countries.includes(input.country)) return false;
    if (input.language && !movie.languages.includes(input.language)) return false;
    if (!q) return true;
    const directors = directorNames(movie).join(" ");
    const blob = [
      movie.title,
      movie.originalTitle ?? "",
      movie.synopsis,
      directors,
      movie.cast.map((member) => member.name).join(" "),
      movie.genres.join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return blob.includes(q);
  });
}

export function searchArchive(q: string) {
  const query = q.trim().toLowerCase();
  if (!query) {
    return { movies: [] as Movie[], people: [] as typeof people, stories: [] as typeof stories };
  }
  const movieHits = filterMovies({ q: query });
  const peopleHits = people.filter((person) =>
    `${person.name} ${person.summary} ${person.roles.join(" ")} ${person.bio.join(" ")}`
      .toLowerCase()
      .includes(query),
  );
  const storyHits = stories.filter((story) =>
    `${story.title} ${story.dek} ${story.paragraphs.join(" ")}`.toLowerCase().includes(query),
  );
  return { movies: movieHits, people: peopleHits, stories: storyHits };
}

export { historyStories, journalStories };
