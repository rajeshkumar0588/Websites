import { motion } from "framer-motion";
import { CRAFT_IMAGES } from "../lib/assets";

const chapters = [
  {
    n: "01",
    title: "Concept",
    body: "Every story begins as a room with no walls. We sit inside that room with writers, directors and showrunners — mining the germ of an idea until it can carry the weight of a season, a feature, a franchise.",
    tag: "Writing rooms · Bibles · Look-books",
    img: CRAFT_IMAGES.clapperboard,
    fit: "contain",
  },
  {
    n: "02",
    title: "Development",
    body: "Pitch decks, series bibles, scene-by-scene breakdowns. We turn a green idea into a package a studio, streamer or investor can say yes to — without draining the soul from the story.",
    tag: "Bibles · Decks · Rights · Packaging",
    img: CRAFT_IMAGES.development,
  },
  {
    n: "03",
    title: "Production",
    body: "On-set continuity, script supervision, showrunner support, second-unit direction. Fifteen years of muscle-memory across streamers and studios — quietly holding the film together while the camera rolls.",
    tag: "Script supervision · AD · Line production",
    img: CRAFT_IMAGES.production,
  },
  {
    n: "04",
    title: "Post",
    img: "https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
    tag: "On-set · Near-set · Studio · Vendor Pipeline",
    paragraphs: [
      "We provide professional production, post production and project supervision services and cutting edge on-set, near-set and studio based workflow and pipeline solutions to meet the ever growing needs and demands of an evolving film, television, advertising and TV series production and post business.",
      "With over 15 years of experience working closely with equipment manufactures, camera companies and post production studios and vendors, we have all the expertise, relationships and knowledge-base to help ensure both quality and efficiency is brought to every production we are associated with.",
      "We intend to partner, associate and streamline various aspects of the production & post production ecosystem and integrate a streamlined approach for the projects we are associated with in the technical, budgetary and operational departments of the production.",
    ],
  },
];

export default function Craft() {
  return (
    <section id="craft" data-testid="craft-section" className="section relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-24">
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow text-[color:var(--st-accent)]">The Manifesto</p>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2
              className="display text-[color:var(--st-ink)]"
              style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}
            >
              Four chapters. <br />
              <em className="display-italic text-[color:var(--st-ink-soft)]">One continuous act.</em>
            </h2>
          </div>
        </div>

        <div className="space-y-32 md:space-y-48">
          {chapters.map((c, i) => (
            <motion.div
              key={c.n}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
              className={`grid grid-cols-12 gap-6 md:gap-10 items-start ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
              data-testid={`craft-chapter-${c.n}`}
            >
              <div className="col-span-12 md:col-span-1 [direction:ltr]">
                <p
                  className="font-serif text-[color:var(--st-accent)]"
                  style={{ fontSize: "clamp(48px, 5vw, 88px)", lineHeight: 1 }}
                >
                  {c.n}
                </p>
              </div>
              <div className="col-span-12 md:col-span-6 [direction:ltr]">
                {c.fit === "contain" ? (
                  <img
                    src={c.img}
                    alt={c.title}
                    className="w-full h-auto object-contain block"
                    style={{ filter: "drop-shadow(0 30px 80px rgba(0,0,0,0.55))" }}
                  />
                ) : (
                  <div className="poster aspect-[4/5]">
                    <img src={c.img} alt={c.title} />
                  </div>
                )}
              </div>
              <div className="col-span-12 md:col-span-5 [direction:ltr] md:pt-8">
                <h3
                  className="display mb-6"
                  style={{ fontSize: "clamp(40px, 4.5vw, 72px)" }}
                >
                  {c.title}
                </h3>
                <p className="eyebrow text-[color:var(--st-ink-mute)] mb-6">{c.tag}</p>
                {c.paragraphs ? (
                  <div className="space-y-5 max-w-md text-[color:var(--st-ink-soft)] leading-relaxed text-base md:text-lg">
                    {c.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-md text-base md:text-lg">
                    {c.body}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
