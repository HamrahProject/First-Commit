import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import "../../../../styles/theme.css";
import "../../../../styles/homepage/devlogs.css";
import DevlogCard from "./DevlogCard";
import { featureDevlogs } from "./featureDevlogs";
import leftArrowUrl from "../../../../assets/icons/left-arrow.svg";
import rightArrowUrl from "../../../../assets/icons/right-arrow.svg";

export default function Devlogs() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [canGoPrevious, setCanGoPrevious] = useState(false);
  const [canGoNext, setCanGoNext] = useState(true);
  const slideCount = featureDevlogs.length + 1;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateControls = () => {
      setCanGoPrevious(viewport.scrollLeft > 1);
      setCanGoNext(
        viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1,
      );
    };

    updateControls();
    viewport.addEventListener("scroll", updateControls, { passive: true });

    const resizeObserver: ResizeObserver | null =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateControls);
    resizeObserver?.observe(viewport);

    return () => {
      viewport.removeEventListener("scroll", updateControls);
      resizeObserver?.disconnect();
    };
  }, []);

  const moveCarousel = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    viewport.scrollBy({
      left: direction * viewport.clientWidth,
      behavior: "auto",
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
          {featureDevlogs.map((devlog, index) => (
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
            <Link
              className="devlogs__see-all"
              to="/"
              onClick={(event) => event.preventDefault()}
              aria-label="See all devlogs. Devlog page is not connected yet."
            >
              <span>See all</span>
              <span className="devlogs__see-all-icon" aria-hidden="true" />
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
