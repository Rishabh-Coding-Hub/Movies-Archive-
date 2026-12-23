import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/chrome";
import { MovieCard } from "@/components/poster";
import { decades } from "@/data/decades";
import { movies } from "@/data/movies";
import { getPerson } from "@/data/people";
import { moviesOnRail, releasedOn } from "@/data/selectors";
import { journalStories, notesFor } from "@/data/stories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Movies Archive — Every Film. Every Era. Every Story." },
      {
        name: "description",
        content:
          "A cinematic library of world cinema: film records, a decade timeline, filmmaker profiles, and a country-aware where-to-watch desk.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const spotlights = ["satyajit-ray", "akira-kurosawa", "hayao-miyazaki"]
    .map((slug) => getPerson(slug))
    .filter((person) => person !== undefined);

  return (
    <Page>
      <section className="shell grid items-end gap-10 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="kicker">Movies Archive</p>
          <h1 className="display mt-4 text-5xl text-ivory sm:text-7xl">Every frame has a story.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            Every film. Every era. Every story. A library of world cinema — early experiments, popular
            epics, and the people who made them — written as an archive, not as a copy of a ratings site.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/history" className="btn btn-gold">
              Explore history
            </Link>
            <Link to="/discover" className="btn">
              Discover movies
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <CinemaDiagram />
          <p className="mt-3 text-xs tracking-widest text-mist uppercase">A house for the picture, not a poster wall</p>
        </div>
      </section>

      <Today />

      <section className="shell grid gap-8 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="kicker">The beginning of cinema</p>
          <h2 className="display mt-3 text-4xl text-ivory sm:text-5xl">A garden in Leeds, not a myth of firsts.</h2>
        </div>
        <div className="lg:col-span-7 text-base leading-relaxed text-mist">
          <p>
            Roundhay Garden Scene, filmed by Louis Le Prince on 14 October 1888, is the earliest motion
            picture known to survive. It is not proof that nothing came before it. The public habit of
            cinema — a paying audience, a projected programme — arrives later, with the Lumières in December
            1895.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/movies/$slug" params={{ slug: "roundhay-garden-scene" }} className="btn">
              Open the film
            </Link>
            <Link to="/history/$slug" params={{ slug: "beginning" }} className="btn">
              Read the essay
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-panel py-14">
        <div className="shell">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="kicker">Travel through time</p>
              <h2 className="display mt-2 text-4xl text-ivory">Decades</h2>
            </div>
            <Link to="/timeline" className="btn hidden sm:inline-flex">
              Full timeline
            </Link>
          </div>
          <div className="rail mt-8">
            {decades.map((decade) => (
              <Link
                key={decade.id}
                to="/timeline/$decade"
                params={{ decade: decade.id }}
                className="w-56 shrink-0 border border-line bg-card p-5"
              >
                <p className="font-serif text-4xl text-gold">{decade.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-mist">{decade.summary.slice(0, 110)}…</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Rail title="In the library" kicker="Discovery" rail="popular" />
      <Rail title="Indian cinema" kicker="From the archive" rail="indian" />
      <Rail title="Elsewhere" kicker="International" rail="international" />

      <section className="shell py-16">
        <p className="kicker">Director spotlight</p>
        <h2 className="display mt-2 text-4xl text-ivory">Three ways of looking</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {spotlights.map((person) => (
            <Link key={person.slug} to="/people/$slug" params={{ slug: person.slug }} className="border border-line bg-card p-6">
              <p className="text-xs tracking-widest text-gold uppercase">{person.roles[0]}</p>
              <h3 className="display mt-3 text-4xl text-ivory">{person.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{person.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-panel py-16">
        <div className="shell">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="kicker">Cinema journal</p>
              <h2 className="display mt-2 text-4xl text-ivory">Essays, not blurbs</h2>
            </div>
            <Link to="/journal" className="btn">
              All essays
            </Link>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {journalStories.slice(0, 3).map((story) => (
              <Link key={story.slug} to="/journal/$slug" params={{ slug: story.slug }} className="border border-line bg-card p-6">
                <p className="text-xs tracking-widest text-gold uppercase">{story.kicker}</p>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-ivory">{story.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{story.dek}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <p className="sr-only">{movies.length} films in the demonstration catalogue.</p>
    </Page>
  );
}

function Rail({ title, kicker, rail }: { title: string; kicker: string; rail: "popular" | "indian" | "international" }) {
  const items = moviesOnRail(rail);
  return (
    <section className="shell py-12">
      <p className="kicker">{kicker}</p>
      <h2 className="display mt-2 text-4xl text-ivory">{title}</h2>
      <div className="rail mt-6">
        {items.map((movie) => (
          <MovieCard key={movie.slug} movie={movie} rail />
        ))}
      </div>
    </section>
  );
}

function Today() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const year = now.getFullYear();
  const releases = releasedOn(month, day);
  const notes = notesFor(month, day);
  const label = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section className="border-y border-line bg-card" suppressHydrationWarning>
      <div className="shell py-10">
        <p className="kicker">Today in cinema</p>
        <h2 className="display mt-2 text-4xl text-ivory">{label}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">
          Releases use the date filed on each archive record. Birthdays and deaths below are separately
          checked notes. If a day has neither, the desk says so instead of inventing one.
        </p>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {releases.map((movie) => (
            <Link key={movie.slug} to="/movies/$slug" params={{ slug: movie.slug }} className="border border-line bg-panel p-5">
              <p className="text-xs tracking-widest text-gold uppercase">Release · {year - movie.year} years</p>
              <h3 className="mt-2 font-serif text-3xl text-ivory">{movie.title}</h3>
              <p className="mt-2 text-sm text-mist">{movie.releaseLabel}</p>
            </Link>
          ))}
          {notes.map((note) => (
            <article key={note.id} className="border border-line bg-panel p-5">
              <p className="text-xs tracking-widest text-gold uppercase">{note.kind}</p>
              <h3 className="mt-2 font-serif text-3xl text-ivory">{note.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{note.detail}</p>
            </article>
          ))}
          {releases.length === 0 && notes.length === 0 ? (
            <p className="border border-line bg-panel p-5 text-mist lg:col-span-3">
              No fact-checked note is filed for this calendar day, and no film in the catalogue uses it as a
              release date.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function CinemaDiagram() {
  return (
    <svg viewBox="0 0 640 460" className="w-full border border-line bg-panel" role="img" aria-label="Diagram of an empty cinema and a projector beam">
      <rect width="640" height="460" fill="var(--color-panel)" />
      <polygon points="250,28 390,28 500,250 140,250" fill="var(--color-gold)" opacity="0.18" />
      <rect x="150" y="48" width="340" height="188" fill="var(--color-canvas)" stroke="var(--color-line)" />
      <rect x="168" y="66" width="304" height="152" fill="var(--color-tone-1)" stroke="var(--color-gold)" />
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 9 }).map((__, seat) => (
          <rect
            key={`${row}-${seat}`}
            x={150 + seat * 40}
            y={280 + row * 26}
            width="28"
            height="14"
            rx="2"
            fill="var(--color-card)"
            stroke="var(--color-line)"
          />
        )),
      )}
      <circle cx="320" cy="24" r="6" fill="var(--color-gold)" />
    </svg>
  );
}
