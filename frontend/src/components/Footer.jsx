import { Link } from "react-router-dom";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import { LOGO } from "../lib/assets";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="border-t border-[color:var(--st-line)] pt-24 pb-10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-16 items-start">
          <div className="col-span-12 md:col-span-6">
            <img src={LOGO} alt="Street Tales Productions" className="h-32 md:h-44 w-auto object-contain -ml-2" data-testid="footer-logo" />
            <p className="font-serif text-xl md:text-2xl text-[color:var(--st-ink)] mt-6 max-w-lg leading-snug">
              <em className="display-italic">From concept writing to final finishing</em> &mdash; we build
              films, series and shows as a <span className="text-[color:var(--st-accent)]">single continuous idea</span>.
            </p>
          </div>
          <div className="col-span-6 md:col-span-2">
            <p className="eyebrow text-[color:var(--st-ink-mute)] mb-4">Studio</p>
            <ul className="space-y-2 text-sm text-[color:var(--st-ink-soft)]">
              <li><Link to="/work" className="link-underline">Work</Link></li>
              <li><Link to="/studio" className="link-underline">Studio</Link></li>
              <li><Link to="/people" className="link-underline">People</Link></li>
              <li><Link to="/journal" className="link-underline">Journal</Link></li>
              <li><Link to="/contact" className="link-underline">Contact</Link></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <p className="eyebrow text-[color:var(--st-ink-mute)] mb-4">Social</p>
            <ul className="space-y-2 text-sm text-[color:var(--st-ink-soft)]">
              <li>
                <a href="https://www.instagram.com/storiesbystreettales/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 link-underline">
                  <Instagram className="w-3.5 h-3.5" /> Instagram
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/rajesh-kumar-a65167a4/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 link-underline">
                  <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 link-underline">
                  <Youtube className="w-3.5 h-3.5" /> YouTube
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-2">
            <p className="eyebrow text-[color:var(--st-ink-mute)] mb-4">Say Hello</p>
            <div className="flex flex-col gap-2">
              <a href="mailto:rajeshkumar@streettalesproductions.com" className="text-sm text-[color:var(--st-ink)] link-underline break-all" data-testid="footer-email">
                rajeshkumar@streettalesproductions.com
              </a>
              <a href="mailto:krishna@streettalesproductions.com" className="text-sm text-[color:var(--st-ink)] link-underline break-all" data-testid="footer-email-krishna">
                krishna@streettalesproductions.com
              </a>
            </div>
            <p className="mt-4 text-xs text-[color:var(--st-ink-mute)]">Mumbai &middot; India</p>
          </div>
        </div>
        <div className="hairline mb-8" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="eyebrow text-[color:var(--st-ink-mute)]">
            © {new Date().getFullYear()} Street Tales Productions
          </p>
          <p className="eyebrow text-[color:var(--st-ink-mute)] hidden md:block">
            Concept &middot; Writing &middot; Development &middot; Production &middot; Post &middot; Final Finishing
          </p>
          <Link to="/admin/login" className="eyebrow text-[color:var(--st-ink-mute)] link-underline" data-testid="footer-admin-link">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
