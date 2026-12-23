import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/chrome";
import { journalStories } from "@/data/stories";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Cinema journal — Movies Archive" },
      { name: "description", content: "Close readings and explainers from the Movies Archive desk." },
    ],
  }),
  component: JournalIndex,
});

function JournalIndex() {
  return (
    <Page>
      <div className="shell py-10">
        <p className="kicker">Cinema journal</p>
        <h1 className="display mt-3 text-5xl text-ivory">Read the film, then the legend</h1>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {journalStories.map((story) => (
            <Link key={story.slug} to="/journal/$slug" params={{ slug: story.slug }} className="border border-line bg-card p-6">
              <p className="text-xs tracking-widest text-gold uppercase">{story.date}</p>
              <h2 className="mt-2 font-serif text-3xl leading-tight text-ivory">{story.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">{story.dek}</p>
            </Link>
          ))}
        </div>
      </div>
    </Page>
  );
}
