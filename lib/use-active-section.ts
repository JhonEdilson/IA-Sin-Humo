"use client";

import { useEffect, useState } from "react";

// Línea de referencia bajo el header `fixed` (h-16 = 64px) + margen: una sección
// se considera activa cuando su borde superior cruza esta línea hacia arriba.
const ACTIVE_LINE = 120;

/**
 * Scroll-spy: devuelve el id de la sección activa según la posición de scroll
 * de la ventana. Activa = la última sección cuyo borde superior ya pasó la línea
 * de referencia. Un guard de fin de página garantiza que la última sección
 * (a menudo corta) se resalte al llegar al final, aunque su top nunca alcance la
 * línea — el bug que tenía el enfoque por franja del IntersectionObserver.
 */
export function useActiveSection(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);
  const idsKey = ids.join("|");

  useEffect(() => {
    const list = idsKey ? idsKey.split("|") : [];
    if (list.length === 0) return;

    const compute = () => {
      // Fin de página: la última sección es la activa aunque no alcance la línea.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveId(list[list.length - 1]);
        return;
      }

      let current = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_LINE) current = id;
      }
      setActiveId(current);
    };

    compute(); // estado inicial al montar
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [idsKey]);

  return activeId;
}

/** Scroll suave a una sección, respetando `prefers-reduced-motion`. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
}
