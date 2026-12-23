import { Link } from "@tanstack/react-router";
import type { Movie } from "@/data/types";
import { directorNames } from "@/data/selectors";

export function Poster({ movie }: { movie: Movie }) {
  const directors = directorNames(movie);
  return (
    <div className="poster" data-tone={movie.tone}>
      <div className="relative z-10">
        <p className="text-xs tracking-widest text-gold uppercase">{movie.year}</p>
        <p className="mt-3 font-serif text-2xl leading-none text-ivory">{movie.title}</p>
      </div>
      <div className="relative z-10">
        <div className="mb-3 h-px w-10 bg-gold" />
        <p className="text-xs tracking-wide text-mist uppercase">{directors.join(", ") || "Archive record"}</p>
      </div>
    </div>
  );
}

export function MovieCard({ movie, rail = false }: { movie: Movie; rail?: boolean }) {
  return (
    <Link
      to="/movies/$slug"
      params={{ slug: movie.slug }}
      className={rail ? "group block w-40 shrink-0 sm:w-48" : "group block"}
    >
      <Poster movie={movie} />
      <p className="mt-3 font-serif text-xl leading-tight text-ivory group-hover:text-gold">{movie.title}</p>
      <p className="mt-1 text-sm text-mist">
        {movie.year} · {movie.countries[0]}
      </p>
    </Link>
  );
}

export function MovieGrid({ movies }: { movies: Movie[] }) {
  if (movies.length === 0) {
    return (
      <p className="border border-line bg-card px-5 py-8 text-mist">
        Nothing in the archive matches those filters. Try clearing one.
      </p>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard key={movie.slug} movie={movie} />
      ))}
    </div>
  );
}
