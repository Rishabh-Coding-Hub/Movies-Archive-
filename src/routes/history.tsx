import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/chrome";
import { historyStories } from "@/data/stories";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Cinema history — Movies Archive" },
      { name: "description", content: "Essays on early cinema, sound, colour, Indian cinema, movements and the digital turn." },
    ],
  }),
  component: HistoryIndex,
});

function HistoryIndex() {
  return (
    <Page>
      <div className="shell py-10">
        <p className="kicker">Cinema history</p>
        <h1 className="display mt-3 text-5xl text-ivory">A library, not a timeline graphic</h1>
        <p className="mt-4 max-w-2xl text-mist">
          Original desk essays. They cite the kind of source they rely on, and they stop when a fact is not in hand.
        </p>
        <div className="mt-8 grid gap-4">
          {historyStories.map((story) => (
            <Link key={story.slug} to="/history/$slug" params={{ slug: story.slug }} className="border border-line bg-card p-6">
              <p className="text-xs tracking-widest text-gold uppercase">{story.kicker}</p>
              <h2 className="mt-2 font-serif text-3xl text-ivory">{story.title}</h2>
              <p className="mt-2 text-sm text-mist">{story.dek}</p>
            </Link>
          ))}
        </div>
      </div>
    </Page>
  );
}
