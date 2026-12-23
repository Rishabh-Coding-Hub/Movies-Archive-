import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/chrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Movies Archive" },
      { name: "description", content: "What Movies Archive is, and what this preview is not." },
    ],
  }),
  component: () => (
    <Page>
      <article className="shell max-w-3xl py-10">
        <p className="kicker">About</p>
        <h1 className="display mt-3 text-5xl text-ivory">A world of cinema, from the first frames to today.</h1>
        <div className="prose-archive mt-6 leading-relaxed text-mist">
          <p>
            Movies Archive is a discovery library: film records, a history of the medium, profiles, and a
            journal. The tagline is “Every film. Every era. Every story.” The work is to earn it slowly,
            with checked dates and writing that has a point of view, not to imitate a larger database.
          </p>
          <p>
            This preview holds a curated demonstration catalogue. It is not connected to a live metadata
            service. Where a figure is missing, the page says unknown. Where a streaming row appears, it is
            labelled as a sample. Lists you make stay on this device.
          </p>
          <p>
            The desk covers world cinema on purpose: early actuality films, Hollywood, Japanese and Korean
            cinema, and Indian industries in more than one language. “Bollywood” is not used here as a name
            for all of Indian film.
          </p>
        </div>
      </article>
    </Page>
  ),
});
