import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api, errText } from "../lib/api";

export default function Journal() {
  const [posts, setPosts] = useState([]);
  const [err, setErr] = useState("");
  useEffect(() => {
    api.get("/blog").then((r) => setPosts(r.data)).catch((e) => setErr(errText(e)));
  }, []);

  return (
    <section id="journal" data-testid="journal-section" className="section relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-24 items-end">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow text-[color:var(--st-accent)] mb-6">The Journal</p>
            <h2
              className="display text-[color:var(--st-ink)]"
              style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}
            >
              Field notes <br />
              <em className="display-italic text-[color:var(--st-ink-soft)]">from the cutting room.</em>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-6">
            <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-md md:ml-auto">
              Occasional writing on story-craft, post-craft and the invisible work
              that holds a scene together — by the founders and their collaborators.
            </p>
          </div>
        </div>

        {err && <p className="text-red-400 text-sm mb-8">{err}</p>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
          {posts.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              data-testid={`journal-post-${p.id}`}
              className="group"
              data-cursor="read"
            >
              <div className="poster aspect-[4/5] mb-6">
                <img src={p.cover} alt={p.title} loading="lazy" />
              </div>
              <p className="eyebrow text-[color:var(--st-accent)] mb-3">
                {p.tag} · {new Date(p.published_at).toLocaleDateString("en-IN", {
                  month: "short",
                  year: "numeric",
                })}
              </p>
              <h3
                className="display mb-4 group-hover:text-[color:var(--st-accent)] transition-colors"
                style={{ fontSize: "clamp(24px, 2.2vw, 36px)" }}
              >
                {p.title}
              </h3>
              <p className="text-[color:var(--st-ink-soft)] leading-relaxed text-sm md:text-base mb-4">
                {p.excerpt}
              </p>
              <p className="eyebrow text-[color:var(--st-ink-mute)]">By {p.author}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
