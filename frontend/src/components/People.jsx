import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PORTRAITS } from "../lib/assets";
import { ArrowRight } from "lucide-react";

const people = [
  {
    id: "rajesh",
    name: "Rajesh Kumar Yadav",
    role: "Co-founder · Production & Post",
    portrait: PORTRAITS.rajesh,
    quote: "Finishing is where a film finally learns what it was always trying to say.",
    body: "Fifteen years across production and post — from online-edit rooms of Bhaag Milkha Bhaag, Bombay Velvet and Sacred Games to post-production on Serious Men, Delhi Crime, Aranyak, Gulmohar and House of Secrets: The Burari Deaths. In 2024, part of the team behind Boong — the first Indian film to receive a BAFTA honour.",
    creditsShort: "Delhi Crime · Boong · Sacred Games · Mirzapur · Serious Men",
  },
  {
    id: "krishna",
    name: "Krishna Pandey",
    role: "Co-founder · Filmmaker",
    portrait: PORTRAITS.krishna,
    quote: "Continuity is grammar. When the grammar disappears, the story can breathe.",
    body: "Script Supervisor, Showrunner's Creative Associate and Director's Assistant on Netflix's Kaala Paani. Script Supervisor on Jaadugar, Amreen and Full Plate. Creative Head on Cartel (MX Player / ALT Balaji) and Coldd Lassi Aur Chicken Masala. Directed the music video Haapus Ke Aam (2025).",
    creditsShort: "Kaala Paani · Jaadugar · Amreen · Cartel · Haapus Ke Aam",
  },
];

const team = [
  {
    id: "atif",
    name: "Atif Mohammad Aziz",
    role: "Writer",
    portrait: PORTRAITS.atif,
    body: "Screenwriter, assistant director and producer. Writer on Atisundar (2018), Third Assistant Director on Ram Madhvani's Aarya (Hotstar, 2020–2021), and Associate Producer on Haapus Ke Aam (2025).",
    credits: "Atisundar · Aarya · Haapus Ke Aam",
  },
];

export default function People({ compact = false }) {
  return (
    <section id="people" data-testid="people-section" className="section relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-16 md:mb-24 items-end">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow text-[color:var(--st-accent)] mb-6">The People</p>
            <h2 className="display text-[color:var(--st-ink)]" style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}>
              The people <br />
              <em className="display-italic text-[color:var(--st-ink-soft)]">behind the stories.</em>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-6 flex flex-col items-start md:items-end gap-6">
            <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-md md:text-right">
              Two founders, one writer, one continuous conversation about what makes a scene
              worth watching. This is the room every project passes through.
            </p>
            {compact && (
              <Link to="/people" className="st-btn" data-testid="people-view-all" data-cursor="view">
                Meet the team <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Co-founders */}
        <div className="space-y-24 md:space-y-40">
          {people.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
              className={`grid grid-cols-12 gap-6 md:gap-12 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}
              data-testid={`founder-${f.id}`}
            >
              <div className="col-span-12 md:col-span-5 [direction:ltr]">
                <div className="poster aspect-[4/5]">
                  <img src={f.portrait} alt={f.name} style={{ objectPosition: "center top" }} />
                </div>
              </div>
              <div className="col-span-12 md:col-span-7 [direction:ltr]">
                <p className="eyebrow text-[color:var(--st-accent)] mb-4">
                  {String(i + 1).padStart(2, "0")} &middot; {f.role}
                </p>
                <h3 className="display mb-6" style={{ fontSize: "clamp(40px, 4.8vw, 84px)" }}>
                  {f.name}
                </h3>
                <blockquote className="display-italic text-[color:var(--st-accent)] mb-8 max-w-xl" style={{ fontSize: "clamp(20px, 1.8vw, 30px)", lineHeight: 1.35 }}>
                  &ldquo;{f.quote}&rdquo;
                </blockquote>
                <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-xl mb-8 text-base md:text-lg">
                  {f.body}
                </p>
                <p className="eyebrow text-[color:var(--st-ink-mute)]">{f.creditsShort}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team */}
        <div className="mt-32">
          <p className="eyebrow text-[color:var(--st-ink-mute)] mb-10 border-t border-[color:var(--st-line)] pt-10">
            The Writers&rsquo; Room
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((m, i) => (
              <motion.article
                key={m.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                data-testid={`team-${m.id}`}
              >
                <div className="poster aspect-[4/5] mb-6">
                  <img src={m.portrait} alt={m.name} />
                </div>
                <p className="eyebrow text-[color:var(--st-ink-mute)] mb-3">{m.role}</p>
                <h4 className="display mb-4" style={{ fontSize: "clamp(24px, 2vw, 32px)" }}>
                  {m.name}
                </h4>
                <p className="text-[color:var(--st-ink-soft)] leading-relaxed text-sm md:text-base mb-4">
                  {m.body}
                </p>
                <p className="eyebrow text-[color:var(--st-ink-mute)]">{m.credits}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
