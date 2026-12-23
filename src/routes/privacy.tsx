import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/chrome";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Movies Archive" },
      { name: "description", content: "What this preview stores, and where." },
    ],
  }),
  component: () => (
    <Page>
      <article className="shell max-w-3xl py-10">
        <p className="kicker">Privacy</p>
        <h1 className="display mt-3 text-5xl text-ivory">Lists stay on your device.</h1>
        <div className="prose-archive mt-6 leading-relaxed text-mist">
          <p>
            This preview does not ask you to register. Watchlists, ratings, notes, collections and
            availability reports are stored in local storage in your browser. They are not sent to a server
            by this catalogue. Clearing site data clears them.
          </p>
          <p>
            The country selector reads your browser language once, to suggest a starting country. It does
            not request your location. You can change the country at any time.
          </p>
          <p>
            There is no advertising account and no sale of personal information in this preview. If that
            ever changes, this page changes first.
          </p>
        </div>
      </article>
    </Page>
  ),
});
