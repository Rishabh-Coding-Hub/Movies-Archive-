import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/chrome";
import { people } from "@/data/people";

export const Route = createFileRoute("/people")({
  head: () => ({
    meta: [
      { title: "People — Movies Archive" },
      { name: "description", content: "Filmmakers and performers with pages in the Movies Archive." },
    ],
  }),
  component: PeopleIndex,
});

function PeopleIndex() {
  return (
    <Page>
      <div className="shell py-10">
        <p className="kicker">People</p>
        <h1 className="display mt-3 text-5xl text-ivory">Who made the work</h1>
        <p className="mt-4 max-w-2xl text-mist">
          Profiles cover the films this archive holds. They are not complete filmographies, and they do not pretend to be.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {people.map((person) => (
            <li key={person.slug}>
              <Link to="/people/$slug" params={{ slug: person.slug }} className="block h-full border border-line bg-card p-5">
                <p className="text-xs tracking-widest text-gold uppercase">{person.roles.join(" · ")}</p>
                <h2 className="mt-2 font-serif text-3xl text-ivory">{person.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-mist">{person.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
