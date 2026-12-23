import { createFileRoute } from "@tanstack/react-router";
import { decades } from "@/data/decades";
import { movies } from "@/data/movies";
import { people } from "@/data/people";
import { stories } from "@/data/stories";

const staticPaths = ["/", "/discover", "/timeline", "/history", "/people", "/journal", "/watchlist", "/search", "/about", "/editorial", "/privacy", "/terms", "/contact"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = [
          ...staticPaths,
          ...movies.map((movie) => `/movies/${movie.slug}`),
          ...people.map((person) => `/people/${person.slug}`),
          ...decades.map((decade) => `/timeline/${decade.id}`),
          ...stories.map((story) => `/${story.kind}/${story.slug}`),
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
          .map((path) => `  <url><loc>${origin}${path}</loc></url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(body, {
          headers: { "content-type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
