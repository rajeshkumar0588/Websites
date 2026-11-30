import { motion } from "framer-motion";
import { PORTRAITS } from "../lib/assets";

const members = [
  {
    id: "atif",
    name: "Atif Mohammad Aziz",
    role: "Writer",
    portrait: PORTRAITS.atif,
    body: "Screenwriter, assistant director and producer. Writer on Atisundar (2018), Third Assistant Director on Ram Madhvani's Aarya (Hotstar, 2020–2021, 8 episodes), and Associate Producer on Haapus Ke Aam (2025). Brings a room-writer's ear for character and a set-hardened instinct for the shape of a scene.",
    credits: "Atisundar · Aarya · Haapus Ke Aam",
  },
];

export default function Team() {
  return (
    <section id="team" data-testid="team-section" className="section relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-20 items-end">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow text-[color:var(--st-accent)] mb-6">The Team</p>
            <h2
              className="display text-[color:var(--st-ink)]"
              style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}
            >
              The writers&rsquo; <br />
              <em className="display-italic text-[color:var(--st-ink-soft)]">room.</em>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-6">
            <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-md md:ml-auto">
              The collaborators who translate a first idea into a scene, a scene
              into a script, and a script into a season.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {members.map((m, i) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              data-testid={`team-${m.id}`}
              className="group"
            >
              <div className="poster aspect-[4/5] mb-6">
                <img src={m.portrait} alt={m.name} />
              </div>
              <p className="eyebrow text-[color:var(--st-ink-mute)] mb-3">
                {String(i + 1).padStart(2, "0")} &middot; {m.role}
              </p>
              <h3
                className="display mb-4"
                style={{ fontSize: "clamp(28px, 2.5vw, 40px)" }}
              >
                {m.name}
              </h3>
              <p className="text-[color:var(--st-ink-soft)] leading-relaxed mb-5 text-sm md:text-base">
                {m.body}
              </p>
              <p className="eyebrow text-[color:var(--st-ink-mute)]">{m.credits}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
