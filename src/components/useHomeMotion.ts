import { useEffect } from "react";

export function useHomeMotion(paused: boolean) {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".landscape");
    if (!page) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("onStage");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 },
    );
    page
      .querySelectorAll(
        ".workGallery > .spread, .design, .studioStrip, .spotlight, .signOff > div",
      )
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".valleyHero");
    if (
      !hero ||
      paused ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const visibility = new IntersectionObserver(([entry]) => {
      hero.toggleAttribute("data-away", !entry.isIntersecting);
    });
    visibility.observe(hero);
    let frame = 0;
    function paint() {
      frame = 0;
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      const depth = Math.max(0, Math.min(1, -bounds.top / bounds.height));
      hero.style.setProperty("--depth", String(depth));
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      visibility.disconnect();
      hero.removeAttribute("data-away");
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
    };
  }, [paused]);
}
