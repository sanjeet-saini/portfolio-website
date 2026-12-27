import { Fragment, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";
import { heroChips, miniCards, profile } from "../data/portfolio";
import { EXPERIMENTS } from "../experiments/config";

const roles = ["Frontend Developer", "React Developer", "JavaScript Developer", "UI Enthusiast"];

// Heading split into words so the intro can lift them one by one.
// `br` breaks the line after the word, `accent` paints it cherry red.
const HEADING = [
  { text: "Building" },
  { text: "modern,", accent: true },
  { text: "animated", accent: true, br: true },
  { text: "and" },
  { text: "responsive" },
  { text: "web" },
  { text: "experiences." },
];
const HEADING_TEXT = HEADING.map((w) => w.text).join(" ");

const intro = EXPERIMENTS.heroIntro;

function Heading() {
  if (!intro) {
    return (
      <h1>
        Building <span className="gradient-text">modern, animated</span>
        <br />
        and responsive web experiences.
      </h1>
    );
  }
  return (
    <h1 aria-label={HEADING_TEXT}>
      {HEADING.map((w, i) => (
        <Fragment key={w.text}>
          <span className="word" aria-hidden="true">
            <span className={`word-inner${w.accent ? " gradient-text" : ""}`}>{w.text}</span>
          </span>
          {w.br ? <br /> : i < HEADING.length - 1 && " "}
        </Fragment>
      ))}
    </h1>
  );
}

// Plays once on load: words rise, the card settles, a red line draws the photo
// frame, then the rest of the hero follows. Skipped for reduced motion.
function useHeroIntro(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!intro || !root) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const img = q(".photo-frame img")[0];
      const svg = q(".frame-line")[0];
      const rect = svg?.querySelector("rect");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(q(".word-inner"), { yPercent: 115, duration: 0.9, ease: "power4.out", stagger: 0.055 }, 0);
      tl.from(q(".hero-card"), { opacity: 0, y: 40, scale: 0.97, duration: 1, clearProps: "transform,opacity" }, 0.15);
      tl.from(
        q(".hero-role, .hero-intro-text, .hero-actions, .hero-meta"),
        { opacity: 0, y: 20, duration: 0.7, stagger: 0.08, clearProps: "transform,opacity" },
        0.5,
      );
      tl.from(
        q(".profile-core .card-title, .profile-core .card-subtitle, .hero-card .eyebrow, .mini-grid"),
        { opacity: 0, y: 14, duration: 0.6, stagger: 0.08, clearProps: "transform,opacity" },
        0.75,
      );

      // Red line draws around the photo, then hands over to the normal border
      if (img && svg && rect) {
        const w = img.offsetWidth;
        const h = img.offsetHeight;
        svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        rect.setAttribute("width", w - 2);
        rect.setAttribute("height", h - 2);
        const len = rect.getTotalLength();
        gsap.set(rect, { strokeDasharray: len, strokeDashoffset: len });
        tl.from(img, { borderColor: "rgba(200, 16, 46, 0)", duration: 0.35, clearProps: "borderColor" }, 1.35);
        tl.set(svg, { opacity: 1 }, 0.35);
        tl.to(rect, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0.35);
        tl.to(svg, { opacity: 0, duration: 0.5, ease: "power1.out" }, 1.45);
      }
    }, root);

    return () => ctx.revert();
  }, [rootRef]);
}

export default function Hero() {
  const rootRef = useRef(null);
  useHeroIntro(rootRef);

  // With the intro on, GSAP handles the entrance, so the scroll-reveal wrapper is a plain div
  const Wrap = intro ? "div" : Reveal;
  const cardProps = intro ? {} : { delay: 120 };

  return (
    <section className="hero" id="home" ref={rootRef}>
      <div className="container hero-grid">
        <Wrap className="hero-content">
          <Heading />
          <p className="hero-role">
            I'm a <Typewriter words={roles} />
          </p>
          <p className="hero-intro-text">
            I'm {profile.name}, a BCA final-year student and frontend developer
            from {profile.location}. I build responsive, interactive web apps
            with HTML, CSS, JavaScript and React — all of them live on GitHub
            Pages. I'm looking for a frontend developer internship.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href={profile.resume} className="btn btn-ghost" download>
              Download Resume ↓
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="hero-meta">
            {heroChips.map((chip) => (
              <div className="hero-chip" key={chip}>
                {chip}
              </div>
            ))}
          </div>
        </Wrap>

        <Wrap className="hero-card" {...cardProps}>
          <div className="profile-ring">
            <div className="profile-core">
              <span className="photo-frame">
                <img src={profile.photo} srcSet={profile.photoSet} alt={`${profile.name} profile photo`} />
                {intro && (
                  <svg className="frame-line" aria-hidden="true">
                    <rect x="1" y="1" rx="15" ry="15" />
                  </svg>
                )}
              </span>
              <div>
                <h2 className="card-title">{profile.role}</h2>
                <p className="card-subtitle">
                  Strong foundation in semantic HTML, modern CSS, DOM
                  manipulation, JavaScript logic building, responsive design and
                  React-based interfaces.
                </p>
              </div>
            </div>
          </div>
          <span className="eyebrow">Frontend Developer | BCA Final Semester</span>
          <div className="mini-grid">
            {miniCards.map((card) => {
              const Wrapper = card.href ? "a" : "div";
              const linkProps = card.href?.startsWith("http")
                ? { href: card.href, target: "_blank", rel: "noreferrer" }
                : card.href
                  ? { href: card.href }
                  : {};
              return (
                <Wrapper className="mini-card" key={card.title} {...linkProps}>
                  <span className="mini-icon" aria-hidden="true">
                    {card.icon}
                  </span>
                  <strong>{card.title}</strong>
                  <span>{card.value}</span>
                </Wrapper>
              );
            })}
          </div>
        </Wrap>
      </div>
    </section>
  );
}
