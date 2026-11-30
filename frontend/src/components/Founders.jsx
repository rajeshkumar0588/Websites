import { motion } from "framer-motion";
import { PORTRAITS } from "../lib/assets";

const founders = [
  {
    id: "rajesh",
    name: "Rajesh Kumar Yadav",
    role: "Co-founder · Production & Post",
    portrait: PORTRAITS.rajesh,
    quote:
      "Finishing is where a film finally learns what it was always trying to say.",
    body: "Fifteen years across production and post — from online-edit rooms of Bhaag Milkha Bhaag, Bombay Velvet and Sacred Games to post-production on Serious Men, Delhi Crime, Aranyak, Gulmohar and House of Secrets: The Burari Deaths. In 2024, part of the team behind Boong — the first Indian film to receive a BAFTA honour.",
    creditsShort: "Delhi Crime · Boong · Sacred Games · Mirzapur · Serious Men",
  },
  {
    id: "krishna",
    name: "Krishna Pandey",
    role: "Co-founder · Filmmaker",
    portrait: PORTRAITS.krishna,
    quote:
      "Continuity is grammar. When the grammar disappears, the story can breathe.",
    body: "Script Supervisor, Showrunner's Creative Associate and Director's Assistant on Netflix's Kaala Paani. Script Supervisor on Jaadugar, Amreen and Full Plate. Creative Head on Cartel (MX Player / ALT Balaji) and Coldd Lassi Aur Chicken Masala. Directed the music video Haapus Ke Aam (2025). Prayagraj-born, ex-software engineer turned filmmaker.",
    creditsShort: "Kaala Paani · Jaadugar · Amreen · Cartel · Haapus Ke Aam",
  },
];

export default function Founders() {
  return (
    <section id="founders" data-testid="founders-section" className="section relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-24">
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow text-[color:var(--st-accent)]">The Co-founders</p>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2
              className="display text-[color:var(--st-ink)]"
              style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}
            >
              Two makers. <br />
              <em className="display-italic text-[color:var(--st-ink-soft)]">One studio.</em>
            </h2>
          </div>
        </div>

        <div className="space-y-32 md:space-y-48">
          {founders.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
              className={`grid grid-cols-12 gap-6 md:gap-12 items-center ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
              data-testid={`founder-${f.id}`}
            >
              <div className="col-span-12 md:col-span-5 [direction:ltr]">
                <div className="poster aspect-[4/5]">
                  <img src={f.portrait} alt={f.name} style={{ objectPosition: "center top" }} />
                </div>
              </div>
              <div className="col-span-12 md:col-span-7 [direction:ltr]">
                <p className="eyebrow text-[color:var(--st-ink-mute)] mb-4">
                  {String(i + 1).padStart(2, "0")} &middot; {f.role}
                </p>
                <h3
                  className="display mb-6"
                  style={{ fontSize: "clamp(40px, 4.8vw, 84px)" }}
                >
                  {f.name}
                </h3>
                <blockquote
                  className="display-italic text-[color:var(--st-accent)] mb-8 max-w-xl"
                  style={{ fontSize: "clamp(20px, 1.8vw, 30px)", lineHeight: 1.35 }}
                >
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
      </div>
    </section>
  );
}
