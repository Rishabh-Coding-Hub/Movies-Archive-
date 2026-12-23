import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/chrome";
import { MovieGrid } from "@/components/poster";
import { searchArchive } from "@/data/selectors";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => ({
    meta: [
      { title: "Search — Movies Archive" },
      { name: "description", content: "Search films, people and essays in the Movies Archive demonstration catalogue." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const result = searchArchive(q);

  return (
    <Page>
      <div className="shell py-10">
        <p className="kicker">Search</p>
        <h1 className="display mt-3 text-5xl text-ivory">{q ? `Results for “${q}”` : "Search the archive"}</h1>
        <form className="mt-6 flex gap-2" method="get">
          <label className="sr-only" htmlFor="q">
            Search
          </label>
          <input id="q" name="q" defaultValue={q} className="field" placeholder="Try Ray, Leeds, Parasite" />
          <button className="btn btn-gold" type="submit">
            Search
          </button>
        </form>
        {!q ? <p className="mt-6 text-mist">Type a name, a title, or a subject.</p> : null}
        {q ? (
          <div className="mt-10 grid gap-12">
            <section>
              <h2 className="font-serif text-3xl">Films</h2>
              <div className="mt-4">
                <MovieGrid movies={result.movies} />
              </div>
            </section>
            <section>
              <h2 className="font-serif text-3xl">People</h2>
              {result.people.length === 0 ? (
                <p className="mt-3 text-mist">No people match.</p>
              ) : (
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {result.people.map((person) => (
                    <li key={person.slug}>
                      <Link to="/people/$slug" params={{ slug: person.slug }} className="block border border-line bg-card p-4">
                        <span className="font-serif text-2xl text-ivory">{person.name}</span>
                        <span className="mt-1 block text-sm text-mist">{person.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section>
              <h2 className="font-serif text-3xl">Essays</h2>
              {result.stories.length === 0 ? (
                <p className="mt-3 text-mist">No essays match.</p>
              ) : (
                <ul className="mt-4 grid gap-3">
                  {result.stories.map((story) => (
                    <li key={story.slug}>
                      <Link
                        to={story.kind === "history" ? "/history/$slug" : "/journal/$slug"}
                        params={{ slug: story.slug }}
                        className="block border border-line bg-card p-4"
                      >
                        <span className="text-xs tracking-widest text-gold uppercase">{story.kind}</span>
                        <span className="mt-1 block font-serif text-2xl text-ivory">{story.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        ) : null}
      </div>
    </Page>
  );
}
