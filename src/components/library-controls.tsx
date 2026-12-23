import { getMovie } from "@/data/movies";
import { useHydrated, useLibrary } from "@/lib/library-store";

export function LibraryControls({ slug }: { slug: string }) {
  const hydrated = useHydrated();
  const entry = useLibrary((state) => state.entries[slug]);
  const collections = useLibrary((state) => state.collections);
  const patch = useLibrary((state) => state.patch);
  const toggleInCollection = useLibrary((state) => state.toggleInCollection);
  const saved = hydrated && entry?.saved;
  const watched = hydrated && entry?.watched;
  const favorite = hydrated && entry?.favorite;
  const rating = hydrated ? entry?.rating ?? null : null;
  const review = hydrated ? entry?.review ?? "" : "";

  return (
    <div className="border border-line bg-card p-5">
      <p className="kicker">Your list</p>
      <p className="mt-2 text-sm text-mist">Saved on this device only. There is no account in this preview.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={saved ? "btn btn-gold" : "btn"} onClick={() => patch(slug, { saved: !saved })}>
          {saved ? "On watchlist" : "Add to watchlist"}
        </button>
        <button type="button" className={watched ? "btn btn-gold" : "btn"} onClick={() => patch(slug, { watched: !watched, saved: true })}>
          {watched ? "Watched" : "Mark watched"}
        </button>
        <button type="button" className={favorite ? "btn btn-gold" : "btn"} onClick={() => patch(slug, { favorite: !favorite, saved: true })}>
          {favorite ? "Favourited" : "Favourite"}
        </button>
      </div>
      <div className="mt-4">
        <p className="text-sm text-mist">Your rating</p>
        <div className="mt-2 flex gap-2">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              className={rating === value ? "btn btn-gold min-w-11 px-0" : "btn min-w-11 px-0"}
              aria-pressed={rating === value}
              onClick={() => patch(slug, { rating: rating === value ? null : value, saved: true })}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
      <label className="mt-4 block text-sm text-mist" htmlFor={`review-${slug}`}>
        A private note
        <textarea
          id={`review-${slug}`}
          className="field mt-2 min-h-24"
          value={review}
          onChange={(event) => patch(slug, { review: event.target.value, saved: true })}
          placeholder="Not published. Stays in this browser."
        />
      </label>
      {hydrated && collections.length > 0 ? (
        <div className="mt-4">
          <p className="text-sm text-mist">Collections</p>
          <ul className="mt-2 grid gap-2">
            {collections.map((collection) => {
              const on = collection.slugs.includes(slug);
              return (
                <li key={collection.id}>
                  <button type="button" className={on ? "btn btn-gold" : "btn"} onClick={() => toggleInCollection(collection.id, slug)}>
                    {on ? `In ${collection.name}` : `Add to ${collection.name}`}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function useSavedMovies(kind: "saved" | "watched" | "favorite") {
  const hydrated = useHydrated();
  const entries = useLibrary((state) => state.entries);
  if (!hydrated) return [];
  return Object.entries(entries)
    .filter(([, entry]) => entry[kind])
    .map(([slug, entry]) => ({ movie: getMovie(slug), entry }))
    .filter((item) => item.movie);
}
