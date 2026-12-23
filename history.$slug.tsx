import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Page } from "@/components/chrome";
import { StoryView } from "@/components/story-view";
import { getStory } from "@/data/stories";

export const Route = createFileRoute("/history/$slug")({
  loader: ({ params }) => {
    const story = getStory(params.slug);
    if (!story || story.kind !== "history") throw notFound();
    return { story };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.story.title} — Movies Archive` : "History — Movies Archive" },
      { name: "description", content: loaderData?.story.dek ?? "Cinema history essay." },
    ],
  }),
  notFoundComponent: () => (
    <Page>
      <div className="shell py-20">
        <h1 className="display text-5xl">That essay is not filed.</h1>
        <Link to="/history" className="btn mt-6">
          Cinema history
        </Link>
      </div>
    </Page>
  ),
  component: () => {
    const { story } = Route.useLoaderData();
    return (
      <Page>
        <StoryView story={story} parent={{ to: "/history", label: "Cinema history" }} />
      </Page>
    );
  },
});
