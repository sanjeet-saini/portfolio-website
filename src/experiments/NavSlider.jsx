import { useEffect, useState } from "react";

// A red line under the navbar that slides to the active link.
// `listRef` is the <ul> of nav links; `active` is the active section id.
export default function NavSlider({ listRef, active }) {
  const [box, setBox] = useState(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const measure = () => {
      const link = list.querySelector(`a[href="#${active}"]`);
      if (!link || !link.offsetWidth) {
        setBox(null);
        return;
      }
      setBox({ left: link.offsetLeft, width: link.offsetWidth });
    };

    measure();
    // Fonts can load after the first paint and change link widths
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [listRef, active]);

  return (
    <li
      className="nav-slider"
      aria-hidden="true"
      style={box ? { transform: `translateX(${box.left}px)`, width: box.width, opacity: 1 } : { opacity: 0 }}
    />
  );
}
