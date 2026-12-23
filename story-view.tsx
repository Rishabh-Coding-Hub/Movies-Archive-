import { Link } from "@tanstack/react-router";
import { getMovie } from "@/data/movies";
import { getDecade } from "@/data/decades";
import type { Story } from "@/data/types";

export function StoryView({ story, parent }: { story: Story; parent: { to: "/history" | "/journal"; label: string } }) {
  return (
    <article className="shell max-w-3xl py-10">
      <p className="kicker">
        <Link to={parent.to}>{parent.label}</Link>
      </p>
      <h1 className="display mt-4 text-5xl text-ivory sm:text-6xl">{story.title}</h1>
      <p className="mt-4 text-lg text-mist">{story.dek}</p>
      <p className="mt-4 text-xs tracking-widest text-gold uppercase">
        {story.author} · {story.date} · Updated {story.updated}
      </p>
      <div className="prose-archive mt-8 text-base leading-relaxed text-ivory">
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      <section className="mt-10">
        <h2 className="font-serif text-3xl">In the archive</h2>
        <ul className="mt-3 grid gap-2 text-sm">
          {story.relatedMovies.map((slug) => {
            const movie = getMovie(slug);
            if (!movie) return null;
            return (
              <li key={slug}>
                <Link to="/movies/$slug" params={{ slug }} className="text-ivory">
                  {movie.title} <span className="text-mist">({movie.year})</span>
                </Link>
              </li>
            );
          })}
          {story.relatedDecades.map((id) => {
            const decade = getDecade(id);
            if (!decade) return null;
            return (
              <li key={id}>
                <Link to="/timeline/$decade" params={{ decade: id }} className="text-ivory">
                  Timeline · {decade.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="mt-8 border border-line bg-card p-5">
        <h2 className="text-xs tracking-widest text-gold uppercase">Sources</h2>
        <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-mist">
          {story.sources.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
