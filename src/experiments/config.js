// Trial effects. Set any flag to false to switch that effect off.
export const EXPERIMENTS = {
  tilt: false, // 3D tilt on project cards
  headingReveal: true, // GSAP word-by-word reveal for section headings
  terminal: true, // Terminal-style "whoami" box in About
  marquee: true, // Scrolling tech stack strip under the hero
  stagger: true, // Cards appear one after another (longer gap + soft scale)
  magnetic: true, // Main buttons pull slightly towards the mouse
  imageReveal: false, // Project images open like a curtain when they scroll in
  navSlider: true, // Red line under the navbar slides to the active link
  heroIntro: true, // Hero plays a short GSAP intro on load (words rise, photo frame draws)
  cardRise: false, // Project cards rise in 3D when they scroll into view
  spotBorder: true, // Red border glow follows the mouse on project cards
};

// Gap between cards in the same row when they appear
export const STAGGER_MS = EXPERIMENTS.stagger ? 130 : 80;

// Heavy motion is skipped on touch devices and for people who prefer reduced motion
export const canAnimate = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Adds one class per switched-on effect to <html>, so the CSS in
// experiments.css only applies when its flag is true.
export function applyExperimentClasses() {
  const root = document.documentElement;
  if (EXPERIMENTS.stagger) root.classList.add("fx-stagger");
  if (EXPERIMENTS.imageReveal) root.classList.add("fx-image-reveal");
  if (EXPERIMENTS.navSlider) root.classList.add("fx-nav-slider");
  if (EXPERIMENTS.cardRise) root.classList.add("fx-card-rise");
  if (EXPERIMENTS.spotBorder) root.classList.add("fx-spot-border");
}
