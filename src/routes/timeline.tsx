import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Page } from "@/components/chrome";
import { decades } from "@/data/decades";
import { moviesInDecade } from "@/data/selectors";

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "Movie timeline — Movies Archive" },
      { name: "description", content: "Decade by decade, from the 1880s to the 2020s." },
    ],
  }),
  component: TimelinePage,
});

function TimelinePage() {
  const [active, setActive] = useState(decades[0]?.id ?? "1880s");
  const decade = decades.find((item) => item.id === active) ?? decades[0];
  const films = moviesInDecade(decade.id);

  return (
    <Page>
      <div className="shell py-10">
        <p className="kicker">Movie timeline</p>
        <h1 className="display mt-3 text-5xl text-ivory">From the first surviving frames</h1>
        <p className="mt-4 max-w-2xl text-mist">
          Choose a decade. The panel stays on this page; the full note opens beside the films we actually hold.
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <ol className="lg:col-span-4">
            {decades.map((item) => {
              const selected = item.id === decade.id;
              return (
                <li key={item.id} className="border-l border-line">
                  <button
                    type="button"
                    className={
                      selected
                        ? "flex min-h-11 w-full items-center gap-3 px-4 text-left text-gold"
                        : "flex min-h-11 w-full items-center gap-3 px-4 text-left text-mist"
                    }
                    aria-pressed={selected}
                    onClick={() => setActive(item.id)}
                  >
                    <span className="font-serif text-2xl">{item.label}</span>
                    <span className="text-xs tracking-wide uppercase">{item.span}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <article className="border border-line bg-card p-6 lg:col-span-8">
            <p className="kicker">{decade.span}</p>
            <h2 className="display mt-2 text-4xl">{decade.label}</h2>
            <p className="mt-4 leading-relaxed text-mist">{decade.summary}</p>
            <h3 className="mt-6 text-xs tracking-widest text-gold uppercase">In the catalogue</h3>
            {films.length === 0 ? (
              <p className="mt-2 text-sm text-mist">No feature page is filed in this decade yet. The events below still are.</p>
            ) : (
              <ul className="mt-2 grid gap-2">
                {films.map((movie) => (
                  <li key={movie.slug}>
                    <Link to="/movies/$slug" params={{ slug: movie.slug }} className="text-ivory">
                      {movie.title} <span className="text-mist">({movie.year})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <h3 className="mt-6 text-xs tracking-widest text-gold uppercase">Marked events</h3>
            <ul className="mt-2 grid gap-3">
              {decade.events.map((event) => (
                <li key={event.text} className="text-sm leading-relaxed text-ivory">
                  <span className="text-gold">{event.year}. </span>
                  {event.text}
                </li>
              ))}
            </ul>
            <Link to="/timeline/$decade" params={{ decade: decade.id }} className="btn mt-6">
              Open the decade page
            </Link>
          </article>
        </div>
      </div>
    </Page>
  );
}
