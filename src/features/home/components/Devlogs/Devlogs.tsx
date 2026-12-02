import { useCallback, useEffect, useRef, useState } from "react";
import type { DevlogItem } from "../../types/Devlog";
import "../../../../styles/theme.css";
import "../../../../styles/homepage/devlogs.css";
import DevlogCard from "./DevlogCard";

const authorImageUrl = new URL(
  "../../../../assets/images/Mousavi.jpg",
  import.meta.url,
).href;
const leftArrowUrl = new URL(
  "../../../../assets/icons/left-arrow.svg",
  import.meta.url,
).href;
const rightArrowUrl = new URL(
  "../../../../assets/icons/right-arrow.svg",
  import.meta.url,
).href;

const featuredDevlogs: DevlogItem[] = [
  {
    id: "feature-architecture-elena",
    category: "Frontend Architecture",
    dateTime: "2026-11-29",
    dateLabel: "2026.11.29",
    title: "Understanding Feature-Based Architecture",
    excerpt:
      "A closer look at organizing frontend applications around features rather than file types. some blah blah to make this longer and make in three line. still trying to make it longer.",
    accent: "blue",
    author: { name: "Eleena Hozhabri", image: authorImageUrl },
  },
  {
    id: "feature-architecture-Sara",
    category: "Frontend Architecture",
    dateTime: "2026-11-29",
    dateLabel: "2026.11.29",
    title: "Understanding Feature-Based Architecture",
    excerpt:
      "A closer look at organizing frontend applications around features rather than file types. some blah blah to make this longer and make in three line. still trying to make it longer.",
    accent: "teal",
    author: { name: "Sara MoradKhani", image: authorImageUrl },
  },
  {
    id: "feature-architecture-Mahsa",
    category: "Frontend Architecture",
    dateTime: "2026-11-29",
    dateLabel: "2026.11.29",
    title: "Understanding Feature-Based Architecture",
    excerpt:
      "A closer look at organizing frontend applications around features rather than file types. some blah blah to make this longer and make in three line. still trying to make it longer.",
    accent: "red",
    author: { name: "Mahsa mousavinia", image: authorImageUrl },
  },
  {
    id: "feature-architecture-Yasaman",
    category: "Frontend Architecture",
    dateTime: "2026-11-29",
    dateLabel: "2026.11.29",
    title: "Understanding Feature-Based Architecture",
    excerpt:
      "A closer look at organizing frontend applications around features rather than file types. some blah blah to make this longer and make in three line. still trying to make it longer.",
    accent: "navy",
    author: { name: "Yasaman Nasiri", image: authorImageUrl },
  },
];

export default function Devlogs() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [canGoPrevious, setCanGoPrevious] = useState(false);
  const [canGoNext, setCanGoNext] = useState(true);
  const slideCount = featuredDevlogs.length + 1;

  const updateControls = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    setCanGoPrevious(viewport.scrollLeft > 1);
    setCanGoNext(
      viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1,
    );
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    updateControls();
    viewport.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(updateControls);
    resizeObserver?.observe(viewport);

    return () => {
      viewport.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
      resizeObserver?.disconnect();
    };
  }, [updateControls]);

  const moveCarousel = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const firstSlide = viewport.querySelector<HTMLElement>("[data-devlog-slide]");
    const track = viewport.querySelector<HTMLElement>(".devlogs__track");
    const slideWidth = firstSlide?.getBoundingClientRect().width ?? viewport.clientWidth;
    const gap = track
      ? Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
      : 0;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    viewport.scrollBy({
      left: direction * (slideWidth + gap),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section className="devlogs" aria-labelledby="devlogs-heading">
      <div className="devlogs__heading-row">
        <div className="devlogs__heading-copy">
          <p className="devlogs__eyebrow" aria-hidden="true">
            $ cat README.md
          </p>
          <h2 className="devlogs__heading" id="devlogs-heading">
            Devlog
          </h2>
          <p className="devlogs__description">
            Thoughts, discoveries, and ideas worth sharing along the way.
          </p>
        </div>

        <div
          className="devlogs__controls"
          role="group"
          aria-label="Devlog carousel controls"
        >
          <button
            className="devlogs__control"
            type="button"
            aria-label="Previous devlogs"
            aria-controls="devlogs-carousel"
            disabled={!canGoPrevious}
            onClick={() => moveCarousel(-1)}
          >
            <img src={leftArrowUrl} alt="" aria-hidden="true" />
          </button>
          <button
            className="devlogs__control"
            type="button"
            aria-label="Next devlogs"
            aria-controls="devlogs-carousel"
            disabled={!canGoNext}
            onClick={() => moveCarousel(1)}
          >
            <img src={rightArrowUrl} alt="" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="devlogs__viewport"
        id="devlogs-carousel"
        ref={viewportRef}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Latest devlogs. Use the previous and next buttons to browse."
      >
        <ol className="devlogs__track">
          {featuredDevlogs.map((devlog, index) => (
            <DevlogCard
              key={devlog.id}
              devlog={devlog}
              slideNumber={index + 1}
              slideCount={slideCount}
            />
          ))}
          <li
            className="devlogs__slide devlogs__slide--see-all"
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideCount} of ${slideCount}`}
          >
            <button
              className="devlogs__see-all"
              type="button"
              aria-disabled="true"
              aria-label="See all devlogs. Devlog page is not connected yet."
            >
              <span>See all</span>
              <span className="devlogs__see-all-icon" aria-hidden="true" />
            </button>
          </li>
        </ol>
      </div>
    </section>
  );
}
