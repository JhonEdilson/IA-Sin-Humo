"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-spy: observa los `<section id>` del TOC y devuelve el id de la
 * sección actualmente "activa" (la más cercana a la parte superior del viewport).
 *
 * `rootMargin` define una franja angosta cerca del top: una sección se
 * considera activa cuando su borde superior entra en esa franja.
 */
export function useActiveSection(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);

  useEffect(() => {
    if (ids.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;

        // De las secciones visibles, la activa es la más cercana al top.
        const topmost = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b
        );
        setActiveId(topmost.target.id);
      },
      { rootMargin: "-10% 0px -75% 0px", threshold: 0 }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

/** Scroll suave a una sección, respetando `prefers-reduced-motion`. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
}
