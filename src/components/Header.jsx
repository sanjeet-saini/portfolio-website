import { useEffect, useRef, useState } from "react";
import { navItems, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { EXPERIMENTS } from "../experiments/config";
import NavSlider from "../experiments/NavSlider";

const sectionIds = navItems.map((item) => item.id);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const listRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="container">
        <nav>
          <a href="#home" className="logo">
            <img className="logo-img" src={profile.logo} alt="" width="42" height="42" />
            <span>{profile.name}</span>
          </a>

          <button
            className="menu-btn"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>

          <ul className={`nav-links ${open ? "open" : ""}`} ref={listRef}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? "active" : ""}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            {EXPERIMENTS.navSlider && <NavSlider listRef={listRef} active={active} />}
          </ul>
        </nav>
      </div>
    </header>
  );
}
