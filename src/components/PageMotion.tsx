"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
export default function PageMotion() {
  const path = usePathname();
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || !Element.prototype.animate)
      return;
    const seen = new WeakSet<Element>();
    const running = new Set<Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          observer.unobserve(el);
          if (
            seen.has(el) ||
            media.matches ||
            el.matches(":focus-within") ||
            el.getBoundingClientRect().top < 60
          )
            continue;
          seen.add(el);
          const animation = el.animate(
            [
              { opacity: 0.45, transform: "translateY(17px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 480,
              delay: Math.min(i++, 3) * 55,
              easing: "cubic-bezier(.18,.85,.24,1)",
              fill: "backwards",
            },
          );
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
        }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    const selector =
      "main > h1,main > .kicker,.railTitle,.routeFrame,.postHead,.postSheet,.reelHead,.history article,.process li,.reflection,.labContent,.honorGrid>button,.sheet article,.meetingBox,.postcard,.readingMenu,.writingPage article,.writingPage h2,.library .cards article,.demoGrid article,.footerMap>div,.sheetTop,.briefActions,.toolsRow,.home .entry,.folio>.blockSection,.study>h2,.replay,.workReel,.signOff";
    const scan = () =>
      document.querySelectorAll(selector).forEach((el) => {
        if (!seen.has(el)) observer.observe(el);
      });
    scan();
    const changes = new MutationObserver((records) => {
      if (
        records.some((r) =>
          Array.from(r.addedNodes).some(
            (n) =>
              n instanceof HTMLElement &&
              (n.matches(selector) || n.querySelector(selector)),
          ),
        )
      )
        scan();
    });
    changes.observe(document.getElementById("content")!, {
      childList: true,
      subtree: true,
    });
    function cancel() {
      running.forEach((a) => a.cancel());
      running.clear();
    }
    media.addEventListener("change", cancel);
    return () => {
      media.removeEventListener("change", cancel);
      observer.disconnect();
      changes.disconnect();
      cancel();
    };
  }, [path]);
  return null;
}
