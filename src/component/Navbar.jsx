
import { useState } from "react";

const links = [
  { label: "Overview", href: "#overview" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    document.documentElement.classList.toggle("dark", nextMode);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur transition-colors duration-300 dark:border-[#292929] dark:bg-black/95">

      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          className="shrink-0 text-lg font-bold tracking-tight text-slate-900 dark:text-white"
          href="#overview"
          onClick={closeMenu}
        >
          Your Brand
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-[#D4D4D4] dark:hover:text-orange-400"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-[#D4D4D4] dark:hover:bg-[#141414]"
            href="/login"
          >
            Log in
          </a>

          <a
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-orange-600 dark:hover:bg-orange-500"
            href="/register"
          >
            Register
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-[#292929] dark:text-orange-400 dark:hover:bg-[#141414]"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-[#D4D4D4] dark:hover:bg-[#141414] focus-visible:outline-2 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg dark:border-[#292929] dark:bg-black md:hidden"
          id="mobile-navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-[#D4D4D4] dark:hover:bg-[#141414]"
                href={link.href}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}

            <div className="mt-2 flex gap-3 border-t border-slate-200 pt-3 dark:border-[#292929]">
              <a
                className="flex-1 rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-[#D4D4D4] dark:hover:bg-[#141414]"
                href="/login"
              >
                Log in
              </a>

              <a
                className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-slate-700 dark:bg-orange-600 dark:hover:bg-orange-500"
                href="/register"
              >
                Register
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
