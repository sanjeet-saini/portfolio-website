import { useEffect } from "react";
import { canAnimate } from "./config";

const SELECTOR = ".hero-actions .btn, .resume-btn";
const RANGE = 50; // px around the button where the pull starts
const STRENGTH = 0.25; // how far the button follows the mouse
const MAX_SHIFT = 10; // px, so a button never moves far from its place

const clamp = (v) => Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, v));

// Main buttons move slightly towards the mouse when it comes near, then
// spring back. Renders nothing; it sets --mx/--my used in experiments.css.
export default function MagneticButtons() {
  useEffect(() => {
    if (!canAnimate()) return undefined;
    const buttons = Array.from(document.querySelectorAll(SELECTOR));
    buttons.forEach((b) => b.classList.add("magnetic"));

    let frame = 0;
    let last = null;

    const update = () => {
      frame = 0;
      if (!last) return;
      const { clientX: x, clientY: y } = last;

      // Only the closest button within range moves, so side-by-side buttons never overlap
      let target = null;
      let best = Infinity;
      buttons.forEach((btn) => {
        const r = btn.getBoundingClientRect();
        const gapX = Math.max(r.left - x, 0, x - r.right);
        const gapY = Math.max(r.top - y, 0, y - r.bottom);
        const dist = Math.hypot(gapX, gapY);
        if (dist < RANGE && dist < best) {
          best = dist;
          target = btn;
        }
      });

      buttons.forEach((btn) => {
        let dx = 0;
        let dy = 0;
        if (btn === target) {
          const r = btn.getBoundingClientRect();
          dx = clamp((x - (r.left + r.width / 2)) * STRENGTH);
          dy = clamp((y - (r.top + r.height / 2)) * STRENGTH);
        }
        btn.style.setProperty("--mx", `${dx.toFixed(1)}px`);
        btn.style.setProperty("--my", `${dy.toFixed(1)}px`);
      });
    };

    const onMove = (e) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
      buttons.forEach((b) => {
        b.classList.remove("magnetic");
        b.style.removeProperty("--mx");
        b.style.removeProperty("--my");
      });
    };
  }, []);

  return null;
}
