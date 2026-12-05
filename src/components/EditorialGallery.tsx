"use client";
import { useReducedMotion } from "@/lib/useReducedMotion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { editorialImages } from "@/config/company";
export default function EditorialGallery() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const reduced = useReducedMotion();
  const drag = useRef<{ x: number; scroll: number } | null>(null);
  const go = (n: number, manual = true) => {
    const next = (n + editorialImages.length) % editorialImages.length;
    if (manual) setPlaying(false);
    const el = track.current;
    if (el)
      el.scrollTo({
        left: (el.children[next] as HTMLElement).offsetLeft - el.offsetLeft,
        behavior: reduced ? "instant" : "smooth",
      });
    setIndex(next);
  };
  useEffect(() => {
    if (!playing || reduced || hover || focus) return;
    const timer = window.setInterval(() => {
      if (document.hidden || !track.current) return;
      const box = track.current.getBoundingClientRect();
      if (box.top > window.innerHeight || box.bottom < 0) return;
      const next = (index + 1) % editorialImages.length;
      const el = track.current;
      el.scrollTo({
        left: (el.children[next] as HTMLElement).offsetLeft - el.offsetLeft,
        behavior: "smooth",
      });
      setIndex(next);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [playing, reduced, hover, focus, index]);
  return (
    <section
      className="editorial-gallery section-space"
      aria-label="Editorial architecture photography"
      aria-roledescription="carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false);
      }}
    >
      <div className="wrap section-top">
        <div>
          <p className="eyebrow">Perspectives on development</p>
          <h2>
            Purpose in the
            <br />
            <span className="serif">bigger picture.</span>
          </h2>
        </div>
        <div className="gallery-controls">
          <button
            className="icon-button"
            aria-label="Previous photograph"
            onClick={() => go(index - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            className="icon-button"
            aria-label={
              playing && !reduced ? "Pause slideshow" : "Play slideshow"
            }
            onClick={() => setPlaying(!playing)}
            disabled={!!reduced}
          >
            {playing && !reduced ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            className="icon-button"
            aria-label="Next photograph"
            onClick={() => go(index + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div
        className="gallery-track"
        ref={track}
        tabIndex={0}
        aria-label="Photographs, swipe or use arrow keys"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            go(index + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            go(index - 1);
          }
        }}
        onTouchStart={() => setPlaying(false)}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") return;
          setPlaying(false);
          drag.current = {
            x: event.clientX,
            scroll: event.currentTarget.scrollLeft,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (drag.current)
            event.currentTarget.scrollLeft =
              drag.current.scroll + drag.current.x - event.clientX;
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onScroll={(event) => {
          const el = event.currentTarget;
          const width = (el.children[0] as HTMLElement).offsetWidth + 24;
          setIndex(Math.min(2, Math.round(el.scrollLeft / width)));
        }}
      >
        {editorialImages.map((photo, i) => (
          <figure
            className="gallery-slide"
            key={photo.src}
            aria-label={`${i + 1} of 3`}
          >
            <div className="gallery-image">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 700px) 85vw, 68vw"
                draggable={false}
              />
            </div>
            <figcaption>
              <span>{photo.label}</span>
              <span className="gallery-count">0{i + 1} / 03</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="wrap scope-note">
        Editorial stock photography for illustration. These are not Greensolve
        projects.
      </p>
    </section>
  );
}
