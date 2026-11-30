import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function StudioBlock() {
  return (
    <section id="studio-teaser" data-testid="studio-teaser-section" className="section relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-12 md:col-span-5"
          >
            <p className="eyebrow text-[color:var(--st-accent)] mb-6">The Studio</p>
            <h2 className="display text-[color:var(--st-ink)] mb-8" style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}>
              Stories begin <br />
              <em className="display-italic text-[color:var(--st-ink-soft)]">before the camera rolls.</em>
            </h2>
            <Link to="/studio" className="st-btn st-btn--accent" data-testid="studio-block-cta" data-cursor="read">
              Enter the studio <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="col-span-12 md:col-span-6 md:col-start-7 space-y-6 text-[color:var(--st-ink-soft)] leading-relaxed text-base md:text-lg"
          >
            <p>
              Street Tales Productions is a Mumbai-based studio built around a single idea:
              writing, production and post-production are not separate departments, but a
              single continuous act of translation.
            </p>
            <p>
              Founded by <span className="text-[color:var(--st-ink)]">Rajesh Kumar Yadav</span>{" "}
              and <span className="text-[color:var(--st-ink)]">Krishna Pandey</span>, the studio
              carries a collective 15+ years across streaming originals, festival features and
              landmark theatrical films &mdash; from BAFTA-honoured Boong to Netflix&rsquo;s
              Delhi Crime and Kaala Paani.
            </p>
            <p>
              We collaborate with writers, directors, showrunners, streamers and studios &mdash; wherever a
              story needs a partner willing to shepherd it from the first blank page to the last colour pass.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
