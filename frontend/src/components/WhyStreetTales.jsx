import { motion } from "framer-motion";

const pillars = [
  { n: "01", title: "Story-First", body: "Every project begins with an idea worth telling." },
  { n: "02", title: "Continuous Craft", body: "Writing, production and post remain connected throughout the creative journey." },
  { n: "03", title: "End-to-End", body: "From the first concept to the final finishing stage." },
  { n: "04", title: "Collaborative", body: "Creative teams, filmmakers and specialists working together." },
  { n: "05", title: "Detail-Driven", body: "Every frame matters." },
];

export default function WhyStreetTales() {
  return (
    <section id="why" data-testid="why-section" className="section relative border-t border-[color:var(--st-line)]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-20">
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow text-[color:var(--st-accent)]">The Difference</p>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2 className="display text-[color:var(--st-ink)]" style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}>
              Why <em className="display-italic text-[color:var(--st-accent)]">Street Tales.</em>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-[color:var(--st-line)] border border-[color:var(--st-line)]">
          {pillars.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              data-testid={`pillar-${p.n}`}
              className="bg-[color:var(--st-bg)] p-8 md:p-10 min-h-[280px] flex flex-col group hover:bg-[color:var(--st-surface)] transition-colors duration-500"
            >
              <p className="eyebrow text-[color:var(--st-accent)] mb-4">{p.n}</p>
              <h3 className="display mb-6" style={{ fontSize: "clamp(24px, 2vw, 30px)" }}>
                {p.title}
              </h3>
              <p className="text-sm text-[color:var(--st-ink-soft)] leading-relaxed mt-auto">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
