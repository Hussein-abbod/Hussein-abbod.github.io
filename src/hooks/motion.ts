import { useEffect, useRef, useState, type RefObject } from "react";

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Adds the "in" class once the element scrolls into view. */
export function useReveal<T extends HTMLElement>(given?: RefObject<T | null>) {
  const own = useRef<T>(null), ref = given ?? own;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Which section id is currently in the middle band of the screen. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0]);
  useEffect(() => {
    // The last section is short, so it never reaches the middle band: pick it at the bottom of the page.
    const end = () => { if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive(ids[ids.length - 1]); };
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting && setActive(e.target.id)); end(); }, { rootMargin: "-40% 0px -55% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el); });
    addEventListener("scroll", end, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", end); };
  }, [ids.join()]);
  return active;
}
