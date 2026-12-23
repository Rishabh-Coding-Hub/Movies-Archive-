import { createFileRoute, Link } from "@tanstack/react-router";
import { FormEvent, useState } from "react";
import { Page } from "@/components/chrome";
import { useSavedMovies } from "@/components/library-controls";
import { countryName } from "@/data/availability";
import { getMovie } from "@/data/movies";
import { useHydrated, useLibrary } from "@/lib/library-store";

export const Route = createFileRoute("/watchlist")({
  head: () => ({
    meta: [
      { title: "Your lists — Movies Archive" },
      { name: "description", content: "Watchlist, watched films, favourites and private notes saved on this device." },
    ],
  }),
  component: WatchlistPage,
});

function WatchlistPage() {
  const hydrated = useHydrated();
  const saved = useSavedMovies("saved");
  const watched = useSavedMovies("watched");
  const favorites = useSavedMovies("favorite");
  const collections = useLibrary((state) => state.collections);
  const reports = useLibrary((state) => state.reports);
  const addCollection = useLibrary((state) => state.addCollection);
  const removeCollection = useLibrary((state) => state.removeCollection);
  const [name, setName] = useState("");

  function onCreate(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) return;
    addCollection(name);
    setName("");
  }

  return (
    <Page>
      <div className="shell py-10">
        <p className="kicker">On this device</p>
        <h1 className="display mt-3 text-5xl text-ivory">Your lists</h1>
        <p className="mt-4 max-w-2xl text-mist">
          Watchlist, watched titles, favourites, ratings and notes stay in this browser. They are not an account
          and they do not follow you to another device.
        </p>
        {!hydrated ? <p className="mt-8 text-mist">Opening your lists…</p> : null}
        {hydrated ? (
          <div className="mt-8 grid gap-10">
            <List title="Watchlist" items={saved} empty="Nothing saved yet. Open a film and add it." />
            <List title="Watched" items={watched} empty="Nothing marked watched." />
            <List title="Favourites" items={favorites} empty="No favourites yet." />
            <section>
              <h2 className="font-serif text-3xl">Collections</h2>
              <form className="mt-4 flex flex-wrap gap-2" onSubmit={onCreate}>
                <label className="sr-only" htmlFor="collection-name">
                  Collection name
                </label>
                <input
                  id="collection-name"
                  className="field max-w-sm"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Name a collection"
                />
                <button className="btn btn-gold" type="submit">
                  Create
                </button>
              </form>
              {collections.length === 0 ? (
                <p className="mt-4 text-sm text-mist">No custom collections. Create one, then add films from their pages.</p>
              ) : (
                <ul className="mt-4 grid gap-3">
                  {collections.map((collection) => (
                    <li key={collection.id} className="border border-line bg-card p-4">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-serif text-2xl">{collection.name}</h3>
                        <button type="button" className="btn" onClick={() => removeCollection(collection.id)}>
                          Remove
                        </button>
                      </div>
                      {collection.slugs.length === 0 ? (
                        <p className="mt-2 text-sm text-mist">Empty.</p>
                      ) : (
                        <ul className="mt-2 text-sm">
                          {collection.slugs.map((slug) => {
                            const film = getMovie(slug);
                            return (
                              <li key={slug}>
                                <Link to="/movies/$slug" params={{ slug }} className="text-ivory">
                                  {film?.title ?? slug}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section>
              <h2 className="font-serif text-3xl">Availability reports</h2>
              {reports.length === 0 ? (
                <p className="mt-3 text-sm text-mist">No reports saved on this device.</p>
              ) : (
                <ul className="mt-3 grid gap-2">
                  {reports.map((report) => (
                    <li key={report.id} className="border border-line px-4 py-3 text-sm">
                      <span className="text-gold">{countryName(report.country)}</span> · {report.slug}
                      <p className="mt-1 text-mist">{report.note}</p>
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

function List({
  title,
  items,
  empty,
}: {
  title: string;
  items: ReturnType<typeof useSavedMovies>;
  empty: string;
}) {
  return (
    <section>
      <h2 className="font-serif text-3xl">{title}</h2>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-mist">{empty}</p>
      ) : (
        <ul className="mt-3 grid gap-2">
          {items.map(({ movie, entry }) =>
            movie ? (
              <li key={movie.slug} className="flex flex-wrap items-baseline justify-between gap-2 border border-line bg-card px-4 py-3">
                <Link to="/movies/$slug" params={{ slug: movie.slug }} className="font-serif text-2xl text-ivory">
                  {movie.title}
                </Link>
                <span className="text-sm text-mist">
                  {movie.year}
                  {entry.rating ? ` · Your rating ${entry.rating}/5` : ""}
                </span>
              </li>
            ) : null,
          )}
        </ul>
      )}
    </section>
  );
}
