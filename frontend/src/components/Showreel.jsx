import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Play } from "lucide-react";

// Uses the Boong trailer as the anchor reel until a bespoke Street Tales showreel is delivered.
const REEL = {
  youtube_id: "2tYC_fBLDUE",
  title: "Boong — Selected Reel",
  poster: "https://img.youtube.com/vi/2tYC_fBLDUE/maxresdefault.jpg",
};

export default function Showreel() {
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="showreel" data-testid="showreel-section" className="relative py-24 md:py-40">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow text-[color:var(--st-accent)] mb-6">The Reel</p>
            <h2 className="display text-[color:var(--st-ink)]" style={{ fontSize: "clamp(40px, 6vw, 92px)" }}>
              Street Tales <em className="display-italic text-[color:var(--st-ink-soft)]">Showreel.</em>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5">
            <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-md md:ml-auto">
              Stories, craft and the journey from concept to final frame — a rolling selection from
              the projects we have shaped.
            </p>
          </div>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
          data-testid="showreel-player"
          className="relative aspect-video w-full overflow-hidden border border-[color:var(--st-line-strong)] bg-black"
        >
          {playing ? (
            <iframe
              src={`https://www.youtube.com/embed/${REEL.youtube_id}?autoplay=1&rel=0&modestbranding=1`}
              title={REEL.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              frameBorder="0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="absolute inset-0 group"
              data-testid="showreel-play-button"
              data-cursor="play"
              aria-label="Play Street Tales showreel"
            >
              <img src={REEL.poster} alt={REEL.title} className="w-full h-full object-cover" style={{ filter: "grayscale(0.35) contrast(1.08) brightness(0.7)" }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex items-center justify-center h-24 w-24 md:h-32 md:w-32 rounded-full bg-[color:var(--st-accent)]/95 text-[color:var(--st-ink)] group-hover:scale-105 transition-transform duration-500">
                  <Play className="w-10 h-10 md:w-14 md:h-14 fill-current translate-x-[3px]" />
                </span>
              </div>
              <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 right-6 md:right-10 flex items-end justify-between">
                <div>
                  <p className="eyebrow text-[color:var(--st-accent)] mb-2">Play Reel</p>
                  <p className="display text-[color:var(--st-ink)]" style={{ fontSize: "clamp(24px, 2.4vw, 42px)" }}>
                    {REEL.title}
                  </p>
                </div>
                <p className="eyebrow text-[color:var(--st-ink-soft)] hidden md:block">2:14 &middot; HD</p>
              </div>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
