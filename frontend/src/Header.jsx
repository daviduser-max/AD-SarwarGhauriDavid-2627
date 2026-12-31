import { useState } from "react";
import { Link } from "react-router";
import NavBar from "./NavBar";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 px-3 sm:px-6 pt-3 sm:pt-4">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-xl border border-stone-200/80 shadow-lg shadow-stone-900/5 rounded-2xl px-3.5 sm:px-4 py-2.5">
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 mr-2 group shrink-0"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-sm shadow-teal-600/20 group-hover:rotate-3 transition">
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342"
                />
              </svg>
            </span>
            <span className="font-display font-extrabold text-lg text-stone-900 tracking-tight leading-none">
              Cursusbeheer<span className="text-orange-500">.</span>
            </span>
          </Link>

          <div className="hidden md:flex flex-1 items-center">
            <NavBar />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu openen of sluiten"
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-stone-100 text-stone-700 hover:bg-stone-200 transition cursor-pointer"
          >
            {menuOpen ? (
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-stone-200/80">
            <NavBar mobile onNavigate={() => setMenuOpen(false)} />
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
