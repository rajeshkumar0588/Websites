import Marquee from "react-fast-marquee";

/**
 * Slow editorial marquee — sits between sections as a breather
 */
export default function EditorialMarquee({ speed = 24 }) {
  const phrase = [
    "Stories from the street",
    "Concept to final frame",
    "Films",
    "Series",
    "Shows",
  ];
  return (
    <div className="marquee-row" data-testid="editorial-marquee">
      <Marquee gradient={false} speed={speed} pauseOnHover={false} autoFill>
        {phrase.map((p, i) => (
          <span
            key={`${p}-${i}`}
            className="display-italic text-[color:var(--st-ink)] mx-10 md:mx-16"
            style={{ fontSize: "clamp(36px, 5vw, 96px)" }}
          >
            {p}
            <span className="mx-8 md:mx-12 text-[color:var(--st-accent)] align-middle">·</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
