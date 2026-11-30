import { motion } from "framer-motion";

const capabilities = [
  {
    n: "01",
    title: "Story",
    services: ["Concept Development", "Writing", "Story Development", "Series Development", "Pitch Development"],
  },
  {
    n: "02",
    title: "Development",
    services: ["Screenplays", "Series Bibles", "Creative Development", "Pitch Materials", "Packaging"],
  },
  {
    n: "03",
    title: "Production",
    services: ["Creative Production", "Production Management", "AD Support", "Script Supervision", "Line Production"],
  },
  {
    n: "04",
    title: "Post & Finishing",
    services: ["Editorial", "Finishing", "Colour", "Online", "Post Supervision"],
  },
];

export default function WhatWeDo() {
  return (
    <section id="services" data-testid="what-we-do-section" className="section relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-20 items-end">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow text-[color:var(--st-accent)] mb-6">Capabilities</p>
            <h2 className="display text-[color:var(--st-ink)]" style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}>
              What we <em className="display-italic text-[color:var(--st-ink-soft)]">do.</em>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-6">
            <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-md md:ml-auto">
              Four capability tracks, one continuous team. Every service we offer is a service
              our founders have actually shipped on a working set.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[color:var(--st-line)] border border-[color:var(--st-line)]">
          {capabilities.map((c, i) => (
            <motion.article
              key={c.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              data-testid={`capability-${c.n}`}
              className="bg-[color:var(--st-bg)] p-8 md:p-12 group hover:bg-[color:var(--st-surface)] transition-colors duration-500"
            >
              <div className="flex items-start justify-between mb-10">
                <p className="display text-[color:var(--st-accent)]" style={{ fontSize: "clamp(28px, 3vw, 44px)" }}>
                  {c.n}
                </p>
                <h3 className="display text-right" style={{ fontSize: "clamp(28px, 3vw, 48px)" }}>
                  {c.title}
                </h3>
              </div>
              <ul className="space-y-3">
                {c.services.map((s) => (
                  <li key={s} className="flex items-center gap-4 text-[color:var(--st-ink-soft)] group-hover:text-[color:var(--st-ink)] transition-colors">
                    <span className="w-2 h-px bg-[color:var(--st-accent)]" />
                    <span className="text-sm md:text-base tracking-wide">{s}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
