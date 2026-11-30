import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Play, ArrowRight } from "lucide-react";

const heroBg =
  "https://images.unsplash.com/photo-1632187989763-c9c620420b4d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=2400";
const filmstripImg =
  "https://images.unsplash.com/photo-1714201624928-d77515c6ffc8?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=2400";

const line = {
  initial: { y: "110%" },
  animate: (i) => ({
    y: "0%",
    transition: { duration: 1.1, ease: [0.2, 0.9, 0.2, 1], delay: 0.15 + i * 0.11 },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);
  const stripY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);

  return (
    <section ref={ref} id="top" data-testid="hero-section" className="relative min-h-[100svh] overflow-hidden vignette">
      <motion.div aria-hidden style={{ y }} className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" style={{ filter: "grayscale(0.55) contrast(1.1) brightness(0.5)" }} />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black" />

      <motion.div aria-hidden style={{ y: stripY }} className="absolute -right-24 top-24 hidden lg:block w-[420px] h-[70vh] rotate-6 opacity-70 filmstrip">
        <img src={filmstripImg} alt="" className="w-full h-full object-cover opacity-60 mix-blend-screen" style={{ filter: "grayscale(0.6) contrast(1.15)" }} />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 pt-40 md:pt-48">
        <div className="flex items-center gap-4">
          <span className="h-px w-8 bg-[color:var(--st-accent)]" />
          <span className="eyebrow text-[color:var(--st-accent)]">Est. 2024 &middot; Mumbai · Films · Series · Shows</span>
        </div>
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 mt-10">
        <h1 className="display text-[color:var(--st-ink)]" style={{ fontSize: "clamp(56px, 11vw, 200px)" }} data-testid="hero-title">
          <span className="mask-line"><motion.span variants={line} initial="initial" animate="animate" custom={0}>Street</motion.span></span>
          <span className="mask-line ml-[6vw] md:ml-[12vw]"><motion.span variants={line} initial="initial" animate="animate" custom={1}><em className="display-italic text-[color:var(--st-accent)]">Tales</em></motion.span></span>
          <span className="mask-line"><motion.span variants={line} initial="initial" animate="animate" custom={2}>Productions.</motion.span></span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
        className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-end"
      >
        <div className="md:col-span-7 md:col-start-2">
          <p className="font-serif leading-[1.2] text-[color:var(--st-ink)]" style={{ fontSize: "clamp(24px, 2.6vw, 40px)" }}>
            <em className="display-italic">From concept writing to final finishing</em> &mdash; we build films, series and shows as a <span className="text-[color:var(--st-accent)]">single continuous idea</span>.
          </p>
        </div>
        <div className="md:col-span-3 md:col-start-10 flex flex-col gap-4">
          <p className="eyebrow text-[color:var(--st-ink-mute)]">Films &middot; Series &middot; Shows &middot; Production &middot; Post</p>
          <div className="flex flex-wrap gap-3 mt-2">
            <a href="#work" className="st-btn st-btn--accent" data-testid="hero-cta-work" data-cursor="view">
              <ArrowRight className="w-4 h-4" /> View Our Work
            </a>
            <a href="#showreel" className="st-btn" data-testid="hero-cta-showreel" data-cursor="play">
              <Play className="w-4 h-4 fill-current" /> Watch Showreel
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }} className="hidden md:flex absolute bottom-6 left-6 z-10 flex-col items-center gap-3">
        <span className="eyebrow text-[color:var(--st-ink-mute)]">Scroll</span>
        <motion.span animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }} className="h-8 w-px bg-[color:var(--st-ink-mute)]" />
      </motion.div>
    </section>
  );
}
