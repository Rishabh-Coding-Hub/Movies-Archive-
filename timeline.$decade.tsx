import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Page } from "@/components/chrome";
import { MovieGrid } from "@/components/poster";
import { getDecade } from "@/data/decades";
import { getStory } from "@/data/stories";
import { moviesInDecade } from "@/data/selectors";

export const Route = createFileRoute("/timeline/$decade")({
  loader: ({ params }) => {
    const decade = getDecade(params.decade);
    if (!decade) throw notFound();
    return { decade };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.decade.label} — Movies Archive` : "Decade — Movies Archive" },
      { name: "description", content: loaderData?.decade.summary ?? "A decade of cinema." },
    ],
  }),
  notFoundComponent: () => (
    <Page>
      <div className="shell py-20">
        <h1 className="display text-5xl">That decade is not on the timeline.</h1>
        <Link to="/timeline" className="btn mt-6">
          Back to the timeline
        </Link>
      </div>
    </Page>
  ),
  component: DecadePage,
});

function DecadePage() {
  const { decade } = Route.useLoaderData();
  const films = moviesInDecade(decade.id);
  const story = decade.storySlug ? getStory(decade.storySlug) : undefined;

  return (
    <Page>
      <article className="shell py-10">
        <p className="kicker">
          <Link to="/timeline">Timeline</Link>
        </p>
        <h1 className="display mt-3 text-5xl sm:text-6xl">{decade.label}</h1>
        <p className="mt-2 text-gold">{decade.span}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{decade.summary}</p>
        <h2 className="mt-10 font-serif text-3xl">Innovations</h2>
        <ul className="mt-3 grid gap-2">
          {decade.innovations.map((item) => (
            <li key={item} className="border border-line bg-card px-4 py-3 text-sm text-ivory">
              {item}
            </li>
          ))}
        </ul>
        <h2 className="mt-10 font-serif text-3xl">Events</h2>
        <ul className="mt-3 grid gap-3">
          {decade.events.map((event) => (
            <li key={event.text} className="text-sm leading-relaxed">
              <span className="text-gold">{event.year}. </span>
              {event.text}
            </li>
          ))}
        </ul>
        {story ? (
          <p className="mt-8">
            <Link
              to={story.kind === "history" ? "/history/$slug" : "/journal/$slug"}
              params={{ slug: story.slug }}
              className="btn"
            >
              Read: {story.title}
            </Link>
          </p>
        ) : null}
        <h2 className="mt-10 font-serif text-3xl">Films in this decade</h2>
        <div className="mt-4">
          <MovieGrid movies={films} />
        </div>
      </article>
    </Page>
  );
}
