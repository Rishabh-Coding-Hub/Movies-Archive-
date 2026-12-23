import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Page } from "@/components/chrome";
import { MovieCard } from "@/components/poster";
import { getPerson } from "@/data/people";
import { filmography } from "@/data/selectors";

export const Route = createFileRoute("/people/$slug")({
  loader: ({ params }) => {
    const person = getPerson(params.slug);
    if (!person) throw notFound();
    return { person };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.person.name} — Movies Archive` : "Person — Movies Archive" },
      { name: "description", content: loaderData?.person.summary ?? "Filmmaker profile." },
    ],
  }),
  notFoundComponent: () => (
    <Page>
      <div className="shell py-20">
        <h1 className="display text-5xl">That person does not have a page yet.</h1>
        <Link to="/people" className="btn mt-6">
          All people
        </Link>
      </div>
    </Page>
  ),
  component: PersonPage,
});

function PersonPage() {
  const { person } = Route.useLoaderData();
  const films = filmography(person.slug);
  const initial = person.name
    .split(" ")
    .slice(-1)[0]
    ?.slice(0, 1)
    .toUpperCase();

  return (
    <Page>
      <article className="shell py-10">
        <p className="kicker">
          <Link to="/people">People</Link>
        </p>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="flex aspect-square items-end border border-line bg-tone-1 p-5 lg:col-span-4">
            <div>
              <p className="font-serif text-7xl text-gold">{initial}</p>
              <p className="mt-4 text-xs tracking-widest text-mist uppercase">{person.roles.join(" · ")}</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <h1 className="display text-5xl sm:text-6xl">{person.name}</h1>
            <p className="mt-4 text-lg text-mist">{person.summary}</p>
            <dl className="mt-6 grid gap-2 text-sm text-ivory">
              {person.born ? (
                <div>
                  <dt className="text-gold">Born</dt>
                  <dd>{person.born}</dd>
                </div>
              ) : null}
              {person.died ? (
                <div>
                  <dt className="text-gold">Died</dt>
                  <dd>{person.died}</dd>
                </div>
              ) : null}
              {person.origin ? (
                <div>
                  <dt className="text-gold">Origin</dt>
                  <dd>{person.origin}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
        <div className="prose-archive mt-8 max-w-3xl text-base leading-relaxed">
          {person.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}
        </div>
        <h2 className="mt-10 font-serif text-3xl">In this archive</h2>
        {films.length === 0 ? (
          <p className="mt-3 text-mist">No film page is linked yet.</p>
        ) : (
          <div className="rail mt-4">
            {films.map((movie) => (
              <MovieCard key={movie.slug} movie={movie} rail />
            ))}
          </div>
        )}
        <p className="mt-8 text-xs text-mist">
          Awards and collaborators are mentioned only where this desk has checked them. A short page is not a claim of a short career.
        </p>
      </article>
    </Page>
  );
}
