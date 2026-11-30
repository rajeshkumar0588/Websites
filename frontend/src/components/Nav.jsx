import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Play } from "lucide-react";
import { LOGO } from "../lib/assets";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/work", label: "Work" },
  { to: "/studio", label: "Studio" },
  { to: "/people", label: "People" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-500 ${
        scrolled || mobileOpen ? "bg-black/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1600px] mx-auto flex items-center justify-between px-6 md:px-12 h-20">
        <Link to="/" data-testid="brand-link" className="flex items-center gap-3">
          <img
            src={LOGO}
            alt="Street Tales Productions"
            className="h-11 md:h-12 w-auto object-contain"
            style={{ filter: "drop-shadow(0 0 24px rgba(0,0,0,0.35))" }}
          />
          <span className="eyebrow text-[color:var(--st-ink-mute)] hidden xl:block">Est. 2024</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className={({ isActive }) =>
                `eyebrow link-underline transition-colors ${
                  isActive ? "text-[color:var(--st-accent)]" : "text-[color:var(--st-ink-soft)] hover:text-[color:var(--st-ink)]"
                }`
              }
              data-cursor="view"
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/#showreel"
            data-testid="nav-cta-showreel"
            className="st-btn st-btn--accent"
            data-cursor="play"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Showreel
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden text-[color:var(--st-ink)]"
          data-testid="nav-mobile-toggle"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[color:var(--st-bg)] border-t border-[color:var(--st-line)]" data-testid="nav-mobile-drawer">
          <nav className="flex flex-col divide-y divide-[color:var(--st-line)]">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-6 py-5 eyebrow ${isActive ? "text-[color:var(--st-accent)]" : "text-[color:var(--st-ink)]"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/#showreel"
              onClick={() => setMobileOpen(false)}
              className="px-6 py-5 eyebrow text-[color:var(--st-accent)] inline-flex items-center gap-2"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Showreel
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
