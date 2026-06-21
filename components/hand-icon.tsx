"use client";

import { useState, type ReactElement } from "react";
import Image from "next/image";
import { LESSON_ICON_PATHS, type LessonIconSlug } from "@/lib/lesson-icons";

/**
 * Ícono hand-drawn (`public/icons/<slug>.png`) con fallback a un ícono Lucide
 * mientras el PNG todavía no exista — no rompe el build ni la página.
 *
 * `fallback` recibe el elemento ya armado (ej. `<Lightbulb className="h-8 w-8" />`):
 * pasar un elemento (no el componente) es lo que permite usar `HandIcon` desde
 * Server Components sin violar las reglas de serialización de RSC.
 */
export function HandIcon({
  slug,
  alt,
  fallback,
  size = 48,
  className,
}: {
  slug: LessonIconSlug;
  alt: string;
  fallback: ReactElement;
  size?: number;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return fallback;
  }

  return (
    <Image
      src={LESSON_ICON_PATHS[slug]}
      alt={alt}
      width={size}
      height={size}
      unoptimized
      className={className}
      onError={() => setErrored(true)}
    />
  );
}
