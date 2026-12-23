import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { FormEvent, ReactNode, useState } from "react";

const links = [
  { to: "/", label: "Home", exact: true },
  { to: "/discover", label: "Discover", exact: false },
  { to: "/timeline", label: "Timeline", exact: false },
  { to: "/history", label: "History", exact: false },
  { to: "/people", label: "People", exact: false },
  { to: "/journal", label: "Journal", exact: false },
] as const;

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 text-gold" aria-hidden="true">
      <circle cx="16" cy="16" r="11.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="2.4" fill="currentColor" />
      <path d="M16 3.2v3.2M16 25.6v3.2M3.2 16h3.2M25.6 16h3.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const q = String(data.get("q") ?? "");
    setOpen(false);
    setSearchOpen(false);
    void navigate({ to: "/search", search: { q } });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="shell flex h-16 items-center gap-4">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark />
          <span className="leading-none">
            <span className="display block text-xl text-ivory">Movies Archive</span>
            <span className="mt-1 hidden text-xs tracking-widest text-mist uppercase sm:block">
              Every film. Every era.
            </span>
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-5 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.exact }}
              className="text-sm text-mist"
              activeProps={{ className: "text-sm text-gold" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-4">
          <button
            type="button"
            className="btn min-h-11 px-3"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen((value) => !value);
              setOpen(false);
            }}
          >
            <Search className="size-4" aria-hidden="true" />
            <span className="sr-only">Search</span>
          </button>
          <Link to="/watchlist" className="btn min-h-11 px-3">
            Lists
          </Link>
          <button
            type="button"
            className="btn min-h-11 px-3 lg:hidden"
            aria-expanded={open}
            onClick={() => {
              setOpen((value) => !value);
              setSearchOpen(false);
            }}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>
      {searchOpen ? (
        <form className="shell flex gap-2 pb-4" onSubmit={onSearch}>
          <label className="sr-only" htmlFor="site-search">
            Search the archive
          </label>
          <input id="site-search" name="q" className="field" placeholder="Search films, people, essays" />
          <button className="btn btn-gold" type="submit">
            Search
          </button>
        </form>
      ) : null}
      {open ? (
        <nav className="shell flex flex-col gap-1 pb-4 lg:hidden" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="flex min-h-11 items-center text-base text-ivory"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="display text-3xl text-ivory">Movies Archive</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">
            A world of cinema, from the first surviving frames to today. This preview is a curated
            demonstration catalogue, not a live feed from a movie database.
          </p>
        </div>
        <div>
          <p className="kicker">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-ivory">
            <li><Link to="/discover">Discover</Link></li>
            <li><Link to="/timeline">Movie timeline</Link></li>
            <li><Link to="/history">Cinema history</Link></li>
            <li><Link to="/people">People</Link></li>
            <li><Link to="/journal">Cinema journal</Link></li>
          </ul>
        </div>
        <div>
          <p className="kicker">The desk</p>
          <ul className="mt-3 space-y-2 text-sm text-ivory">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/editorial">Editorial policy</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/watchlist">Watchlist</Link></li>
          </ul>
        </div>
        <div>
          <p className="kicker">Policies</p>
          <ul className="mt-3 space-y-2 text-sm text-ivory">
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
            <li><Link to="/editorial">Copyright and sources</Link></li>
          </ul>
        </div>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-line py-6 text-xs tracking-wide text-mist uppercase sm:flex-row sm:justify-between">
        <p>Curated demo · Unknown stays unknown</p>
        <p>No full films are hosted here</p>
      </div>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas text-ivory">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-gold focus:px-3 focus:py-2 focus:text-canvas">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">{children}</main>
      <SiteFooter />
    </div>
  );
}
