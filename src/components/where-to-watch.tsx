import { useEffect, useState } from "react";
import {
  countries,
  countryName,
  lookupAvailability,
  offerTypeLabel,
  samplePreparedLabel,
  suggestCountryFromLanguage,
} from "@/data/availability";
import { useHydrated, useLibrary } from "@/lib/library-store";

export function CountrySelect({ id }: { id: string }) {
  const hydrated = useHydrated();
  const country = useLibrary((state) => state.country);
  const setCountry = useLibrary((state) => state.setCountry);

  useEffect(() => {
    if (!useLibrary.getState().country) {
      const suggested = suggestCountryFromLanguage(window.navigator.language || "en-US");
      useLibrary.getState().setCountry(suggested);
    }
  }, []);

  return (
    <label className="block text-sm text-mist" htmlFor={id}>
      Country
      <select
        id={id}
        className="field mt-2"
        value={hydrated ? country ?? "" : ""}
        onChange={(event) => setCountry(event.target.value)}
      >
        {!hydrated || !country ? <option value="">Choosing a country…</option> : null}
        {countries.map((item) => (
          <option key={item.code} value={item.code}>
            {item.name}
          </option>
        ))}
      </select>
      <span className="mt-2 block text-xs leading-relaxed">
        Suggested from your browser language when you first visit. You can change it. A result for one
        country is never reused for another.
      </span>
    </label>
  );
}

export function WhereToWatch({ slug, title }: { slug: string; title: string }) {
  const hydrated = useHydrated();
  const country = useLibrary((state) => state.country);
  const addReport = useLibrary((state) => state.addReport);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const active = hydrated && country ? country : null;
  const result = active ? lookupAvailability(slug, active) : null;

  return (
    <section className="border border-line bg-panel p-5 sm:p-7" aria-labelledby="watch-heading">
      <p className="kicker">Where to watch</p>
      <h2 id="watch-heading" className="display mt-2 text-4xl text-ivory">
        Legal options, by country
      </h2>
      <div className="mt-4 border border-gold bg-canvas px-4 py-3 text-sm leading-relaxed text-ivory">
        Demonstration dataset, not a live check. Rows below are samples prepared for this preview on{" "}
        {samplePreparedLabel}. They are not proof that {title} is streaming, rentable, or free today.
        No prices are shown, because no current price is on file. No title links are shown, because none
        have been verified. Do not treat a provider name as a recommendation or a fact.
      </div>
      <div className="mt-5 max-w-md">
        <CountrySelect id={`country-${slug}`} />
      </div>

      <div className="mt-6" aria-live="polite">
        {!active || !result ? (
          <p className="text-mist">Country not chosen yet.</p>
        ) : result === "unsupported" ? (
          <Status
            label="Unsupported"
            text={`${countryName(active)} is outside this preview’s sample map. Unsupported is not the same thing as unavailable, and it is not the same thing as unknown.`}
          />
        ) : result.state === "unknown" ? (
          <Status
            label="Unknown"
            text={`No sample row and no verified listing for ${title} in ${countryName(active)}. Unknown means we will not guess. It does not mean the film is absent from that country.`}
          />
        ) : result.state === "none" ? (
          <Status
            label="Sample: no offer"
            text={`The demonstration file for ${countryName(active)} lists no offer. That shows how an unavailable result will look. It is not a live confirmation that ${title} cannot be watched there.`}
          />
        ) : (
          <ul className="grid gap-3">
            {result.offers.map((offer) => (
              <li key={`${offer.provider}-${offer.type}`} className="border border-line bg-card px-4 py-4">
                <p className="text-xs tracking-widest text-gold uppercase">Sample · {offerTypeLabel[offer.type]}</p>
                <p className="mt-2 font-serif text-2xl text-ivory">{offer.provider}</p>
                <dl className="mt-3 grid gap-1 text-sm text-mist">
                  <div className="flex justify-between gap-4">
                    <dt>Direct link</dt>
                    <dd>Not verified</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Local price</dt>
                    <dd>Not shown</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Last verification</dt>
                    <dd>None</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-4 text-xs text-mist">Sample prepared {samplePreparedLabel}. Last live verification: never.</p>

      <div className="mt-6">
        <button type="button" className="btn" onClick={() => setOpen((value) => !value)}>
          Report an incorrect listing
        </button>
        {open ? (
          <form
            className="mt-4 grid gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (!active) return;
              addReport({ slug, country: active, note: note.trim() || "Marked incorrect" });
              setNote("");
              setSaved(true);
            }}
          >
            <label className="text-sm text-mist" htmlFor={`report-${slug}`}>
              What looks wrong for {active ? countryName(active) : "this country"}?
            </label>
            <textarea
              id={`report-${slug}`}
              className="field min-h-28"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="This note stays on this device. It is not sent to a moderation desk."
            />
            <button className="btn btn-gold w-fit" type="submit" disabled={!active}>
              Save report on this device
            </button>
            {saved ? <p className="text-sm text-gold">Saved on this device. Nothing was transmitted.</p> : null}
          </form>
        ) : null}
      </div>
    </section>
  );
}

function Status({ label, text }: { label: string; text: string }) {
  return (
    <div className="border border-line bg-card px-4 py-4">
      <p className="text-xs tracking-widest text-gold uppercase">{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-ivory">{text}</p>
    </div>
  );
}
