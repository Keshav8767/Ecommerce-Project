import { useEffect, useState } from "react";
import { Link } from "react-router";
import "./Hero.css";

const P = "/images/products/";
const SLIDES = [
  // Add your electronics image path here, e.g. P + "headphones.jpg"
  { name: "Electronics", term: "electronics", image: null },
  { name: "Fashion", term: "fashion", image: P + "adults-plain-cotton-tshirt-2-pack-teal.jpg" },
  { name: "Home & Kitchen", term: "home", image: P + "elegant-white-dinner-plate-set.jpg" },
  { name: "Sports & Fitness", term: "sports", image: P + "intermediate-composite-basketball.jpg" },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [held, setHeld] = useState(false); // mouse or keyboard is on the showcase
  const slide = SLIDES[active];
  const running = !paused && !held;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), 4000);
    return () => clearTimeout(id);
  }, [active, running]);

  return (
    <section className="hero">
      <div className="hero-inner page-container">
        <div className="hero-copy">
          <h1>
            Everything you{" "}
            <span className="hero-love">
              love
              <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 9C30 3 65 2 98 6" pathLength="1" />
              </svg>
            </span>
            , in one place.
          </h1>
          <p>Shop electronics, fashion, home essentials and more.</p>
          <Link to="/" className="hero-button">Shop Now</Link>
        </div>

        <div
          className="showcase"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
        >
          <Link to={`/?search=${slide.term}`} className="arch" aria-label={`Shop ${slide.name}`}>
            {slide.image ? (
              <img key={slide.name} src={slide.image} alt="" />
            ) : (
              <span key={slide.name}>{slide.name}</span>
            )}
          </Link>

          <div className="showcase-tabs">
            {SLIDES.map((s, i) => (
              <button
                key={s.name}
                type="button"
                className={i === active ? "is-active" : ""}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                {s.name}
                {i === active && running && <span className="progress" />}
              </button>
            ))}
            <button type="button" onClick={() => setPaused(!paused)}>
              {paused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}