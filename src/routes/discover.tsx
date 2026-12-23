import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Page } from "@/components/chrome";
import { MovieGrid } from "@/components/poster";
import { allCountries, allDecades, allGenres, allLanguages, filterMovies } from "@/data/selectors";

type DiscoverSearch = {
  genre?: string;
  decade?: string;
  country?: string;
  language?: string;
  q?: string;
};

function readParam(value: unknown) {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

export const Route = createFileRoute("/discover")({
  validateSearch: (search: Record<string, unknown>): DiscoverSearch => ({
    genre: readParam(search.genre),
    decade: readParam(search.decade),
    country: readParam(search.country),
    language: readParam(search.language),
    q: readParam(search.q),
  }),
  head: () => ({
    meta: [
      { title: "Discover — Movies Archive" },
      { name: "description", content: "Filter the Movies Archive catalogue by genre, decade, country and language." },
    ],
  }),
  component: DiscoverPage,
});

function DiscoverPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/discover" });
  const results = filterMovies(search);

  function setFilter(key: keyof DiscoverSearch, value: string) {
    void navigate({ search: { ...search, [key]: value || undefined } });
  }

  return (
    <Page>
      <div className="shell py-10">
        <p className="kicker">Discover</p>
        <h1 className="display mt-3 text-5xl text-ivory">The catalogue</h1>
        <p className="mt-4 max-w-2xl text-mist">
          {results.length} films in view. Filters describe this demonstration catalogue only.
        </p>
        <form
          className="mt-6 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setFilter("q", String(data.get("q") ?? ""));
          }}
        >
          <label className="sr-only" htmlFor="discover-q">
            Search titles
          </label>
          <input id="discover-q" name="q" defaultValue={search.q ?? ""} className="field" placeholder="Title, person, word" />
          <button className="btn btn-gold" type="submit">
            Filter
          </button>
        </form>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select label="Genre" value={search.genre ?? ""} options={allGenres} onChange={(value) => setFilter("genre", value)} />
          <Select label="Decade" value={search.decade ?? ""} options={allDecades} onChange={(value) => setFilter("decade", value)} />
          <Select label="Country" value={search.country ?? ""} options={allCountries} onChange={(value) => setFilter("country", value)} />
          <Select label="Language" value={search.language ?? ""} options={allLanguages} onChange={(value) => setFilter("language", value)} />
        </div>
        <button
          type="button"
          className="btn mt-4"
          onClick={() => void navigate({ search: {} })}
        >
          Clear filters
        </button>
        <div className="mt-8">
          <MovieGrid movies={results} />
        </div>
      </div>
    </Page>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="text-sm text-mist">
      {label}
      <select className="field mt-2" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Any</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
