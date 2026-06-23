"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { lessons } from "@/lib/curriculum";
import { useProgress, getLessonStatus, getCurrentLessonSlug } from "@/lib/progress";
import { CourseCard } from "@/components/course-card";

/**
 * Sección "Syllabus" del landing: carrusel horizontal de cards con estado real
 * de progreso (localStorage vía useProgress). Client component porque necesita
 * leer el progreso del visitante; el resto del landing sigue siendo server.
 */
export function Syllabus() {
  const { completed } = useProgress();
  const current = getCurrentLessonSlug(completed);
  const trackRef = useRef<HTMLDivElement>(null);

  // ponytail: scroll nativo en vez de librería de carrusel. Avanza ~un card por click.
  const scroll = (dir: 1 | -1) =>
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <section id="syllabus" className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-28">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Syllabus
          </h2>
          <p className="mt-1.5 text-muted-foreground">
            Tu ruta de aprendizaje curada. Hazlas en orden, cada una se apoya en la anterior.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Anterior"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Siguiente"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-8 flex snap-x gap-6 overflow-x-auto px-1 pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {lessons.map((lesson) => {
          const base = getLessonStatus(lesson, completed);
          const status = lesson.slug === current ? "in-progress" : base;
          return (
            <div key={lesson.slug} className="w-[19rem] shrink-0 snap-start pr-1">
              <CourseCard
                lesson={lesson}
                status={status}
                href={`/leccion/${lesson.slug}`}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
