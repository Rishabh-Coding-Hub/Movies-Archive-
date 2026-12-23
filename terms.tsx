import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/chrome";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms — Movies Archive" },
      { name: "description", content: "What you can expect from this Movies Archive preview." },
    ],
  }),
  component: () => (
    <Page>
      <article className="shell max-w-3xl py-10">
        <p className="kicker">Terms</p>
        <h1 className="display mt-3 text-5xl text-ivory">A catalogue, not a cinema.</h1>
        <div className="prose-archive mt-6 leading-relaxed text-mist">
          <p>
            Movies Archive does not offer the films themselves. Nothing here is a license to copy, download
            or publicly perform a picture. Titles, names and historical facts are used to identify and
            discuss works.
          </p>
          <p>
            Demonstration data can be wrong, incomplete or out of date. Sample streaming rows are not an
            offer from those companies and not a promise that a title is available. Box-office lines are
            published estimates, not audits.
          </p>
          <p>
            Your notes are private to this browser. Do not store anything in them that you would mind losing.
          </p>
        </div>
      </article>
    </Page>
  ),
});
