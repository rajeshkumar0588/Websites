import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { api, errText } from "../lib/api";

const projectTypes = ["Feature Film", "Series", "Advertising", "Music Video", "Post-Production", "Other"];
const projectStages = ["Idea", "Script", "Development", "Production", "Post"];

export default function Contact({ variant = "section" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    project_type: "",
    project_stage: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in your name, email, subject and message.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/contact", form);
      setSent(true);
      toast.success("Your note has landed on our desk. We'll be in touch soon.");
      setForm({ name: "", email: "", company: "", subject: "", project_type: "", project_stage: "", message: "" });
    } catch (err) {
      toast.error(errText(err));
    } finally {
      setLoading(false);
    }
  };

  const wrapperClass = variant === "page"
    ? "pt-40 pb-32 min-h-[100svh]"
    : "section border-t border-[color:var(--st-line)]";

  return (
    <section id="contact" data-testid="contact-section" className={`${wrapperClass} relative`}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-12 md:col-span-5"
          >
            <p className="eyebrow text-[color:var(--st-accent)] mb-6">Let&rsquo;s talk</p>
            <h2 className="display text-[color:var(--st-ink)] mb-8" style={{ fontSize: "clamp(48px, 7vw, 120px)" }}>
              Have a <br />
              <em className="display-italic text-[color:var(--st-accent)]">story?</em>
            </h2>
            <p className="font-serif text-2xl md:text-3xl text-[color:var(--st-ink)] mb-8 max-w-md">
              Tell us where it begins.
            </p>
            <p className="text-[color:var(--st-ink-soft)] leading-relaxed max-w-md mb-10">
              Whether it&rsquo;s the germ of a feature idea or a series close to lock,
              we&rsquo;d love to hear it. Tell us where you are and where you want to
              land &mdash; we&rsquo;ll take it from there.
            </p>
            <div className="space-y-6">
              <div>
                <p className="eyebrow text-[color:var(--st-ink-mute)] mb-2">Studio</p>
                <p className="text-[color:var(--st-ink)]">Mumbai &middot; India</p>
              </div>
              <div>
                <p className="eyebrow text-[color:var(--st-ink-mute)] mb-2">Say hello</p>
                <div className="flex flex-col gap-2">
                  <a href="mailto:rajeshkumar@streettalesproductions.com" className="text-[color:var(--st-ink)] link-underline break-all" data-testid="contact-email-link" data-cursor="write">
                    rajeshkumar@streettalesproductions.com
                  </a>
                  <a href="mailto:krishna@streettalesproductions.com" className="text-[color:var(--st-ink)] link-underline break-all" data-testid="contact-email-link-krishna" data-cursor="write">
                    krishna@streettalesproductions.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            onSubmit={onSubmit}
            data-testid="contact-form"
            className="col-span-12 md:col-span-7 md:pl-6 md:border-l md:border-[color:var(--st-line)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              <div>
                <label className="eyebrow text-[color:var(--st-ink-mute)]">Your name</label>
                <input type="text" data-testid="contact-name-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="st-field" placeholder="Full name" />
              </div>
              <div>
                <label className="eyebrow text-[color:var(--st-ink-mute)]">Email</label>
                <input type="email" data-testid="contact-email-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="st-field" placeholder="you@studio.com" />
              </div>
              <div>
                <label className="eyebrow text-[color:var(--st-ink-mute)]">Company</label>
                <input type="text" data-testid="contact-company-input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="st-field" placeholder="Studio, network or independent" />
              </div>
              <div>
                <label className="eyebrow text-[color:var(--st-ink-mute)]">Subject</label>
                <input type="text" data-testid="contact-subject-input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="st-field" placeholder="A pilot we&rsquo;d like to talk about" />
              </div>
              <div className="md:col-span-2">
                <label className="eyebrow text-[color:var(--st-ink-mute)] block mb-3">Project type</label>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, project_type: t })}
                      data-testid={`contact-type-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                      className={`text-[11px] tracking-[0.2em] uppercase px-4 py-2 border transition-colors ${
                        form.project_type === t
                          ? "border-[color:var(--st-accent)] text-[color:var(--st-accent)]"
                          : "border-[color:var(--st-line)] text-[color:var(--st-ink-soft)] hover:text-[color:var(--st-ink)]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="eyebrow text-[color:var(--st-ink-mute)] block mb-3">Project stage</label>
                <div className="flex flex-wrap gap-2">
                  {projectStages.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, project_stage: t })}
                      data-testid={`contact-stage-${t.toLowerCase()}`}
                      className={`text-[11px] tracking-[0.2em] uppercase px-4 py-2 border transition-colors ${
                        form.project_stage === t
                          ? "border-[color:var(--st-accent)] text-[color:var(--st-accent)]"
                          : "border-[color:var(--st-line)] text-[color:var(--st-ink-soft)] hover:text-[color:var(--st-ink)]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="eyebrow text-[color:var(--st-ink-mute)]">Project description</label>
                <textarea rows={5} data-testid="contact-message-input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="st-field resize-none" placeholder="Where the story starts, and where you&rsquo;d like it to land." />
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <button type="submit" disabled={loading} data-testid="contact-submit-button" data-cursor="send" className="st-btn st-btn--accent disabled:opacity-50">
                {loading ? "Sending…" : sent ? "Start a Conversation" : "Start a Conversation"} <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-[color:var(--st-ink-mute)] max-w-sm">
                We usually reply within two working days.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
