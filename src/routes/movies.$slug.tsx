import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LibraryControls } from "@/components/library-controls";
import { Page } from "@/components/chrome";
import { MovieCard, Poster } from "@/components/poster";
import { WhereToWatch } from "@/components/where-to-watch";
import { getMovie } from "@/data/movies";
import { getPerson } from "@/data/people";
import { directorNames, similarMovies } from "@/data/selectors";

export const Route = createFileRoute("/movies/$slug")({
  loader: ({ params }) => {
    const movie = getMovie(params.slug);
    if (!movie) throw notFound();
    return { movie };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.movie.title} (${loaderData.movie.year}) — Movies Archive`
          : "Film — Movies Archive",
      },
      {
        name: "description",
        content: loaderData?.movie.synopsis.slice(0, 155) ?? "Film record from Movies Archive.",
      },
    ],
  }),
  notFoundComponent: () => (
    <Page>
      <div className="shell py-20">
        <p className="kicker">Missing record</p>
        <h1 className="display mt-3 text-5xl">That film is not in this catalogue.</h1>
        <Link to="/discover" className="btn mt-6">
          Browse the archive
        </Link>
      </div>
    </Page>
  ),
  component: MoviePage,
});

function MoviePage() {
  const { movie } = Route.useLoaderData();
  const directors = movie.directorSlugs
    .map((slug) => getPerson(slug))
    .filter((person) => person !== undefined);
  const related = similarMovies(movie);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Movie",
    name: movie.title,
    alternateName: movie.originalTitle,
    datePublished: movie.releaseDate,
    duration: undefined,
    countryOfOrigin: movie.countries,
    inLanguage: movie.languages,
    genre: movie.genres,
    description: movie.synopsis,
    director: directors.map((person) => ({ "@type": "Person", name: person.name })),
  };

  return (
    <Page>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <article className="shell py-10">
        <p className="kicker">
          <Link to="/discover">Films</Link>
          <span className="text-mist"> · {movie.decade}</span>
        </p>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Poster movie={movie} />
            <p className="mt-3 text-xs leading-relaxed text-mist">
              Original archive plate. This is not an official poster, and it does not reproduce copyrighted key art.
            </p>
          </div>
          <div className="lg:col-span-8">
            <h1 className="display text-5xl text-ivory sm:text-6xl">{movie.title}</h1>
            {movie.originalTitle && movie.originalTitle !== movie.title ? (
              <p className="mt-3 font-serif text-2xl text-mist italic">{movie.originalTitle}</p>
            ) : null}
            <p className="mt-4 text-sm tracking-wide text-gold uppercase">
              {movie.year} · {movie.countries.join(" · ")} · {movie.languages.join(" · ")}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory">{movie.synopsis}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Fact label="Release" value={movie.releaseLabel} />
              <Fact label="Runtime" value={movie.runtimeLabel} />
              <Fact label="Directors" value={directorNames(movie).join(", ") || "Unknown"} />
              <Fact label="Genres" value={movie.genres.join(", ")} />
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <CreditList label="Writers" names={movie.writers} />
          <CreditList label="Producers" names={movie.producers} />
          <CastList label="Main cast" people={movie.cast} />
          <CastList label="Supporting cast" people={movie.supporting} />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Fact label="Production companies" value={movie.companies.length ? movie.companies.join(", ") : "Unknown"} />
          <Fact label="Budget" value={movie.budget} />
          <Fact label="Worldwide box office" value={movie.boxOffice} />
          <Fact
            label="Audience rating"
            value="Not connected. This preview does not display a live audience score, and it will not invent one."
          />
        </div>

        <section className="mt-8">
          <h2 className="font-serif text-3xl text-ivory">Awards</h2>
          {movie.awards.length === 0 ? (
            <p className="mt-3 text-mist">None recorded on this page. That is not a claim that the film won nothing.</p>
          ) : (
            <ul className="mt-3 grid gap-2">
              {movie.awards.map((award) => (
                <li key={award} className="border border-line bg-card px-4 py-3 text-sm leading-relaxed text-ivory">
                  {award}
                </li>
              ))}
            </ul>
          )}
        </section>

        {movie.productionNote ? (
          <section className="mt-8 border border-line bg-panel p-5">
            <h2 className="font-serif text-3xl text-ivory">Behind the frame</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist">{movie.productionNote}</p>
          </section>
        ) : null}

        <p className="mt-6 text-sm text-mist">
          Trailer and official website: not linked, because a checked URL is not on file. Missing is shown as
          missing.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <WhereToWatch slug={movie.slug} title={movie.title} />
          </div>
          <div className="lg:col-span-5">
            <LibraryControls slug={movie.slug} />
          </div>
        </div>

        <section className="mt-12">
          <h2 className="font-serif text-3xl text-ivory">Related in the archive</h2>
          {related.length === 0 ? (
            <p className="mt-3 text-mist">No related titles are filed.</p>
          ) : (
            <div className="rail mt-5">
              {related.map((item) => (
                <MovieCard key={item.slug} movie={item} rail />
              ))}
            </div>
          )}
        </section>
        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-mist">
          Dates, credits and prizes follow widely published filmographies and award records. Figures for money
          are repeated only as published ranges, or marked unknown. This is an original archive entry in a
          demonstration catalogue, not a live database and not a copy of another publisher’s page.
        </p>
      </article>
    </Page>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-line bg-card px-4 py-3">
      <p className="text-xs tracking-widest text-gold uppercase">{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-ivory">{value}</p>
    </div>
  );
}

function CreditList({ label, names }: { label: string; names: string[] }) {
  return (
    <div className="border border-line bg-card px-4 py-3">
      <h2 className="text-xs tracking-widest text-gold uppercase">{label}</h2>
      {names.length === 0 ? (
        <p className="mt-2 text-sm text-mist">Unknown</p>
      ) : (
        <ul className="mt-2 text-sm text-ivory">
          {names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CastList({
  label,
  people,
}: {
  label: string;
  people: { name: string; character?: string; slug?: string }[];
}) {
  return (
    <div className="border border-line bg-card px-4 py-3">
      <h2 className="text-xs tracking-widest text-gold uppercase">{label}</h2>
      {people.length === 0 ? (
        <p className="mt-2 text-sm text-mist">Not separately credited on this record.</p>
      ) : (
        <ul className="mt-2 grid gap-2 text-sm">
          {people.map((person) => (
            <li key={`${person.name}-${person.character ?? ""}`}>
              {person.slug ? (
                <Link to="/people/$slug" params={{ slug: person.slug }} className="text-ivory">
                  {person.name}
                </Link>
              ) : (
                <span className="text-ivory">{person.name}</span>
              )}
              {person.character ? <span className="text-mist"> — {person.character}</span> : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
