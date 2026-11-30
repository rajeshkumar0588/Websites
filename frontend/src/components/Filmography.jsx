import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { api, errText } from "../lib/api";

const FILTERS = ["All", "Film", "Series"];

export default function SelectedWork({ heading = true, limit = null, filterable = true }) {
  const [films, setFilms] = useState([]);
  const [filter, setFilter] = useState("All");
  const [err, setErr] = useState("");

  useEffect(() => {
    api.get("/filmography").then((r) => setFilms(r.data)).catch((e) => setErr(errText(e)));
  }, []);

  const visible = useMemo(() => {
    let list = filter === "All" ? films : films.filter((f) => f.category === filter);
    if (limit) list = list.slice(0, limit);
    return list;
  }, [films, filter, limit]);

  return (
    <section id="work" data-testid="selected-work-section" className="section relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {heading && (
          <div className="grid grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
            <div className="col-span-12 md:col-span-6">
              <p className="eyebrow text-[color:var(--st-accent)] mb-6">Selected Work</p>
              <h2 className="display text-[color:var(--st-ink)]" style={{ fontSize: "clamp(44px, 6.5vw, 108px)" }}>
                Films. Series. <br />
                <em className="display-italic text-[color:var(--st-ink-soft)]">Stories.</em>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-6 flex flex-col items-start md:items-end gap-6">
              <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-md md:text-right">
                A working index of films and series our founders have shaped &mdash;
                streaming originals, festival features and long-form theatrical work.
              </p>
              <Link to="/work" className="st-btn" data-testid="selected-work-view-all" data-cursor="view">
                View all work <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {filterable && (
          <div className="flex flex-wrap gap-3 mb-12 border-y border-[color:var(--st-line)] py-5">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-testid={`project-filter-${f.toLowerCase()}`}
                data-cursor="view"
                className={`eyebrow px-5 py-2 border transition-colors ${
                  filter === f
                    ? "border-[color:var(--st-accent)] text-[color:var(--st-accent)]"
                    : "border-[color:var(--st-line)] text-[color:var(--st-ink-soft)] hover:text-[color:var(--st-ink)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        {err && <p className="text-sm text-red-400 mb-8">{err}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
          {visible.map((f, i) => (
            <motion.article
              key={f.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06 }}
              data-testid={`project-card-${f.slug}`}
              className="group relative"
            >
              <Link to={`/work/${f.slug}`} className="block" data-cursor="view">
                <div className="poster aspect-[16/10] overflow-hidden">
                  <img src={f.poster} alt={f.title} loading="lazy" />
                </div>
                <div className="pt-6 grid grid-cols-12 gap-4 items-start">
                  <div className="col-span-8">
                    <h3 className="display group-hover:text-[color:var(--st-accent)] transition-colors leading-none" style={{ fontSize: "clamp(28px, 2.6vw, 44px)" }}>
                      {f.title}
                    </h3>
                    <p className="eyebrow text-[color:var(--st-ink-mute)] mt-3">
                      {f.year} &middot; {f.category}
                      {f.platform ? ` · ${f.platform}` : ""}
                    </p>
                    <p className="text-sm text-[color:var(--st-ink-soft)] mt-3 max-w-xl">
                      Street Tales role &middot; <span className="text-[color:var(--st-ink)]">{f.role}</span>
                    </p>
                  </div>
                  <div className="col-span-4 flex items-center justify-end pt-2">
                    <span className="eyebrow text-[color:var(--st-ink-soft)] group-hover:text-[color:var(--st-accent)] transition-colors inline-flex items-center gap-2">
                      View Project <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
