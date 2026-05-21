/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { useEffect, useMemo, useState } from "preact/hooks";
import { Dashboard } from "../Dashboard";

const CAROUSEL_IMAGES = [
  {
    src: "https://media.defense.gov/2021/Oct/08/2002871193/-1/-1/0/211008-F-ZZ000-2001.JPG",
    alt: "Toastmasters members gather for a leadership workshop, smiling and clapping.",
    caption: "Leaders growing together at a Toastmasters workshop.",
    credit: "U.S. Air Force photo"
  },
  {
    src: "https://media.defense.gov/2016/Dec/09/2001668497/-1/-1/0/161208-F-TC510-1001.JPG",
    alt: "Club members participate in a Toastmasters meeting, practicing public speaking.",
    caption: "Practising prepared speeches with supportive feedback.",
    credit: "U.S. Air Force photo"
  },
  {
    src: "https://api.dvidshub.net/image/6592853/660x495.jpg",
    alt: "A Toastmasters member gestures while presenting to fellow club members.",
    caption: "Sharing stories that inspire confident communication.",
    credit: "DVIDS public domain"
  }
] as const;

const CAROUSEL_INTERVAL_MS = 7000;

type CarouselImage = (typeof CAROUSEL_IMAGES)[number];

function ImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageCount = CAROUSEL_IMAGES.length;

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % imageCount);
    }, CAROUSEL_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [imageCount]);

  const activeImage = useMemo<CarouselImage>(
    () => CAROUSEL_IMAGES[activeIndex],
    [activeIndex]
  );
  const goToIndex = (targetIndex: number) => {
    setActiveIndex((targetIndex + imageCount) % imageCount);
  };

  const handlePrevious = () => {
    setActiveIndex((index) => (index - 1 + imageCount) % imageCount);
  };

  const handleNext = () => {
    setActiveIndex((index) => (index + 1) % imageCount);
  };

  return (
    <section class="tm-carousel" aria-label="Toastmasters highlights">
      <div class="tm-carousel-viewport">
        {CAROUSEL_IMAGES.map((image, index) => {
          const isActive = index === activeIndex;
          return (
            <figure
              class={`tm-carousel-slide${isActive ? " is-active" : ""}`}
              aria-hidden={isActive ? "false" : "true"}
            >
              <img src={image.src} alt={image.alt} loading={isActive ? "eager" : "lazy"} />
              <figcaption>
                <span class="tm-carousel-caption">{image.caption}</span>
                <span class="tm-carousel-credit">{image.credit}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div class="tm-carousel-controls">
        <button
          type="button"
          class="tm-carousel-button"
          onClick={handlePrevious}
          aria-label="View previous highlight"
        >
          Prev
        </button>
        <div class="tm-carousel-status" role="status" aria-live="polite">
          Slide {activeIndex + 1} of {imageCount}
        </div>
        <button
          type="button"
          class="tm-carousel-button"
          onClick={handleNext}
          aria-label="View next highlight"
        >
          Next
        </button>
      </div>
      <div class="tm-carousel-dots" role="tablist" aria-label="Select highlight">
        {CAROUSEL_IMAGES.map((image, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              type="button"
              class={`tm-carousel-dot${isActive ? " is-active" : ""}`}
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${index + 1}: ${image.caption}`}
              onClick={() => goToIndex(index)}
            />
          );
        })}
      </div>
      <span class="tm-carousel-sr" aria-live="polite">{activeImage.caption}</span>
    </section>
  );
}

export function RewardsPage() {
  return (
    <section class="tm-page tm-rewards">
      <header class="tm-section-header">
        <p class="tm-section-kicker">Celebrate Growth</p>
        <h1>Rewards and Recognition</h1>
        <p>
          Capture weekly roles, track points, and spotlight the members who make every session memorable.
          All of the club&#39;s gamification—from point collection to leaderboards—lives right here so you can
          keep recognition focused and transparent.
        </p>
      </header>

      <ImageCarousel />

      <section class="tm-rewards-gamification" aria-labelledby="rewards-gamification-heading">
        <div class="tm-rewards-gamification-header">
          <h2 id="rewards-gamification-heading">Toastmaster Gamification Hub</h2>
          <p>
            Log weekly meetings, monitor live standings, and review past winners without leaving the Rewards and Recognition space.
          </p>
        </div>
        <Dashboard />
      </section>
    </section>
  );
}
