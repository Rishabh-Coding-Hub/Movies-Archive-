import { createFileRoute } from "@tanstack/react-router";
import { FormEvent, useState } from "react";
import { Page } from "@/components/chrome";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Movies Archive" },
      { name: "description", content: "Write to the Movies Archive desk. This preview keeps the note on your device." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const draft = {
      name: String(data.get("name") ?? ""),
      note: String(data.get("note") ?? ""),
      at: new Date().toISOString(),
    };
    window.localStorage.setItem("movies-archive-contact-draft", JSON.stringify(draft));
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <Page>
      <article className="shell max-w-3xl py-10">
        <p className="kicker">Contact</p>
        <h1 className="display mt-3 text-5xl text-ivory">The desk is not a mailbox yet.</h1>
        <p className="mt-4 text-mist">
          Corrections are welcome — a date, a credit, a bad sample row. This preview has no inbox connected,
          so the note below is saved on this device as a draft and is not delivered.
        </p>
        <form className="mt-6 grid gap-3" onSubmit={onSubmit}>
          <label className="text-sm text-mist" htmlFor="name">
            Name
            <input id="name" name="name" className="field mt-2" />
          </label>
          <label className="text-sm text-mist" htmlFor="note">
            Note
            <textarea id="note" name="note" required className="field mt-2 min-h-32" />
          </label>
          <button className="btn btn-gold w-fit" type="submit">
            Keep draft on this device
          </button>
          {sent ? <p className="text-sm text-gold">Draft saved in this browser. Nothing was sent.</p> : null}
        </form>
      </article>
    </Page>
  );
}
