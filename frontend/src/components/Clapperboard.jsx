import { motion } from "framer-motion";

/**
 * Illustrated "chalkboard" clapperboard slate rendered in SVG.
 * Sits inside Craft chapter 01 (Concept) as a visual anchor for the studio.
 */
export default function Clapperboard({ prod = "STREET TALES PRODUCTIONS", dir = "KRISHNA PANDEY & RAJESH KUMAR YADAV", cam = "—", scene = "01", take = "01", roll = "24" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
      className="relative w-full aspect-[4/5] bg-[color:var(--st-surface)] overflow-hidden"
      data-testid="clapperboard-slate"
      aria-label="Clapperboard slate"
    >
      <div className="absolute inset-0" style={{
        background:
          "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.06), transparent 55%), linear-gradient(180deg, #0b0b0a 0%, #060605 100%)",
      }} />

      {/* Top striped stick */}
      <div className="absolute top-6 left-6 right-6 h-14 md:h-20 overflow-hidden">
        <div className="w-full h-full flex">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} style={{ transform: "skewX(-24deg)" }} className={`flex-1 ${i % 2 === 0 ? "bg-[color:var(--st-ink)]" : "bg-[color:var(--st-bg)]"}`} />
          ))}
        </div>
      </div>

      {/* Slate body */}
      <div className="absolute inset-x-6 top-24 md:top-32 bottom-6 border border-[color:var(--st-line-strong)] p-6 md:p-8 flex flex-col justify-between"
           style={{
             background:
               "repeating-linear-gradient(180deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 32px, transparent 32px, transparent 64px)",
           }}>
        <div>
          <div className="mb-6 md:mb-8">
            <p className="eyebrow text-[color:var(--st-ink-mute)] mb-2">PROD.</p>
            <p
              className="font-serif text-[color:var(--st-ink)] leading-tight"
              style={{ fontSize: "clamp(20px, 2.2vw, 34px)" }}
            >
              {prod}
            </p>
          </div>
          <div className="mb-6 md:mb-8">
            <p className="eyebrow text-[color:var(--st-ink-mute)] mb-2">DIR.</p>
            <p
              className="font-serif text-[color:var(--st-accent)] leading-tight"
              style={{ fontSize: "clamp(18px, 1.9vw, 28px)" }}
            >
              {dir}
            </p>
          </div>
          <div className="mb-6 md:mb-8">
            <p className="eyebrow text-[color:var(--st-ink-mute)] mb-2">CAM.</p>
            <p
              className="font-serif text-[color:var(--st-ink-soft)] leading-tight"
              style={{ fontSize: "clamp(18px, 1.9vw, 28px)" }}
            >
              {cam}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-[color:var(--st-line)] pt-6">
          <div>
            <p className="eyebrow text-[color:var(--st-ink-mute)] mb-1">Roll</p>
            <p className="font-serif text-2xl text-[color:var(--st-ink)]">{roll}</p>
          </div>
          <div>
            <p className="eyebrow text-[color:var(--st-ink-mute)] mb-1">Scene</p>
            <p className="font-serif text-2xl text-[color:var(--st-ink)]">{scene}</p>
          </div>
          <div>
            <p className="eyebrow text-[color:var(--st-ink-mute)] mb-1">Take</p>
            <p className="font-serif text-2xl text-[color:var(--st-ink)]">{take}</p>
          </div>
        </div>
      </div>

      {/* Subtle grain layer inside slate */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.9'/></svg>\")",
        }}
      />
    </motion.div>
  );
}
