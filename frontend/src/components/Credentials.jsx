import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";

// Platforms and honours drawn verbatim from the verified filmography.
const platforms = ["Netflix", "Prime Video", "Disney+ Hotstar", "ZEE5", "MX Player", "SonyLIV", "BAFTA-honoured"];

export default function Credentials() {
  return (
    <section id="credentials" data-testid="credentials-section" className="relative py-20 md:py-28 border-y border-[color:var(--st-line)]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="eyebrow text-[color:var(--st-accent)] mb-4"
        >
          Stories we&rsquo;ve helped bring to life
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="display text-[color:var(--st-ink)]"
          style={{ fontSize: "clamp(28px, 3.4vw, 52px)" }}
        >
          Made with the platforms that <em className="display-italic text-[color:var(--st-ink-soft)]">shape the medium.</em>
        </motion.h2>
      </div>
      <div className="marquee-row" style={{ borderTop: "none" }}>
        <Marquee gradient={false} speed={30} autoFill pauseOnHover={false}>
          {platforms.map((p, i) => (
            <span key={`${p}-${i}`} className="display text-[color:var(--st-ink)] mx-10 md:mx-16 flex items-center gap-8" style={{ fontSize: "clamp(28px, 4vw, 72px)" }}>
              {p}
              <span className="text-[color:var(--st-accent)]">·</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
