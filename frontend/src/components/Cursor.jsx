import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor — subtle circle that expands & shows a label when
 * hovering over anything with data-cursor="view|play|read".
 * Hidden on touch devices.
 */
export default function Cursor() {
  const dot = useRef(null);
  const [label, setLabel] = useState("");
  const [grow, setGrow] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;
    setVisible(true);
    document.documentElement.classList.add("hide-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;

    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target;
      const withCursor = target?.closest?.("[data-cursor]");
      if (withCursor) {
        setGrow(true);
        setLabel(withCursor.getAttribute("data-cursor") || "");
      } else {
        setGrow(false);
        setLabel("");
      }
    };

    let raf;
    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      if (dot.current) {
        dot.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("hide-cursor");
    };
  }, []);

  if (!visible) return null;
  return (
    <div ref={dot} className={`st-cursor ${grow ? "grow" : ""}`} data-testid="custom-cursor">
      <span className="label">{label}</span>
    </div>
  );
}
