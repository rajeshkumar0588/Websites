import { motion } from "framer-motion";

const stages = [
  { n: "01", title: "Concept", body: "The germ of an idea, examined until it can carry the weight of a season." },
  { n: "02", title: "Writing", body: "Screenplays, series bibles, scene-by-scene breakdowns." },
  { n: "03", title: "Development", body: "Pitch materials, packaging, decks. Turning a green idea into a green light." },
  { n: "04", title: "Production", body: "On-set continuity, script supervision, showrunner support, second-unit direction." },
  { n: "05", title: "Post", body: "Assembly, offline, VFX supervision, sound design — orchestrated end-to-end." },
  { n: "06", title: "Final Finishing", body: "Online editing, DI, mastering and delivery. Where the film becomes itself." },
];

export default function ContinuousIdea() {
  return (
    <section id="continuous" data-testid="continuous-idea-section" className="section relative border-y border-[color:var(--st-line)]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-20">
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow text-[color:var(--st-accent)]">The Philosophy</p>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2 className="display text-[color:var(--st-ink)]" style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}>
              One <em className="display-italic text-[color:var(--st-accent)]">continuous</em> idea.
            </h2>
            <p className="mt-8 text-[color:var(--st-ink-soft)] leading-relaxed max-w-2xl text-lg md:text-xl">
              From concept writing to final finishing &mdash; we build films, series and shows as a single continuous idea.
              Six stages, one creative journey, one finished work.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* vertical connector on md+ */}
          <div aria-hidden className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[color:var(--st-line-strong)]" />
          <ol className="space-y-14 md:space-y-24">
            {stages.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.2, 0.9, 0.2, 1] }}
                data-testid={`continuous-stage-${s.n}`}
                className={`grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-16 ${
                  i % 2 === 0 ? "" : "md:[direction:rtl]"
                }`}
              >
                <div className={`[direction:ltr] ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <p className="eyebrow text-[color:var(--st-accent)] mb-2">{s.n}</p>
                  <h3 className="display mb-4" style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>
                    {s.title}
                  </h3>
                  <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-md md:ml-auto md:mr-0" style={{ marginLeft: i % 2 === 0 ? "auto" : undefined }}>
                    {s.body}
                  </p>
                </div>
                <div className="[direction:ltr] relative hidden md:flex items-center justify-center">
                  <span className="relative flex items-center justify-center w-16 h-16 rounded-full border border-[color:var(--st-line-strong)] bg-[color:var(--st-bg)]">
                    <span className="w-3 h-3 rounded-full bg-[color:var(--st-accent)]" />
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-20 md:mt-28 text-center">
          <p className="display-italic text-[color:var(--st-ink-soft)]" style={{ fontSize: "clamp(20px, 2vw, 32px)" }}>
            One idea &rarr; one creative journey &rarr; one finished work.
          </p>
        </div>
      </div>
    </section>
  );
}
