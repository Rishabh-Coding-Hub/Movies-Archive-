import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/chrome";

export const Route = createFileRoute("/editorial")({
  head: () => ({
    meta: [
      { title: "Editorial policy — Movies Archive" },
      { name: "description", content: "How Movies Archive treats facts, images, money and disputed claims." },
    ],
  }),
  component: () => (
    <Page>
      <article className="shell max-w-3xl py-10">
        <p className="kicker">Editorial policy</p>
        <h1 className="display mt-3 text-5xl text-ivory">Unknown is a value.</h1>
        <div className="prose-archive mt-6 leading-relaxed text-mist">
          <p>
            Dates, names, prizes and runtimes are taken from widely published filmographies, festival and
            academy records, and archive institutions. When those sources disagree, the page says they
            disagree. A missing budget is not written as zero.
          </p>
          <p>
            Historical claims that are still argued — especially “the first film” — are written with the
            limit attached. Roundhay Garden Scene is described as the earliest surviving motion picture, not
            as proof that no earlier film was made.
          </p>
          <p>
            Images on film pages are original typographic plates, not official posters and not stills we do
            not have the right to show. The site does not host full films and does not link to unauthorized
            copies. A public-domain note is not a download button.
          </p>
          <p>
            Streaming availability, if it is ever connected, will come from a permitted source such as the
            TMDB watch-provider data, with attribution and without scraping other services. Until then the
            where-to-watch panel is a labelled demonstration. Prices are omitted unless a current figure is
            actually supplied. Country results are stored separately and are never copied across borders.
          </p>
          <p>
            Essays are original to this desk, dated, and sourced. They are not rewritten versions of another
            publisher’s articles. Sponsored writing, if it ever exists, will be labelled as such and kept
            apart from these pages.
          </p>
        </div>
      </article>
    </Page>
  ),
});
