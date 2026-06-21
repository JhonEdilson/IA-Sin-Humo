/**
 * Mapa de íconos hand-drawn (variante light, ver `references/handdrawn-icon-light.md`).
 * Jhon genera estos PNG con Gemini y los guarda en `public/icons/<slug>.png`.
 * Mientras un archivo no exista, `HandIcon` cae a un ícono Lucide (ver `components/hand-icon.tsx`).
 */
export type LessonIconSlug = "l1" | "l2" | "l3" | "hero" | "badge";

export const LESSON_ICON_PATHS: Record<LessonIconSlug, string> = {
  l1: "/icons/l1.png",
  l2: "/icons/l2.png",
  l3: "/icons/l3.png",
  hero: "/icons/hero.png",
  badge: "/icons/badge.png",
};

const ORDER_TO_SLUG: Record<number, LessonIconSlug> = { 1: "l1", 2: "l2", 3: "l3" };

/** Mapea el `order` (1-3) de una lección a su slug de ícono (`l1`-`l3`). */
export function lessonIconSlug(order: number): LessonIconSlug {
  return ORDER_TO_SLUG[order] ?? "l1";
}
