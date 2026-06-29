"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { type Lesson, getNextLesson, getPreviousLesson, lessons } from "@/lib/curriculum";
import { type TocEntry } from "@/lib/toc";
import { getLessonStatus, useProgress } from "@/lib/progress";
import { LessonCompleteModal } from "@/components/lesson-complete-modal";
import { LessonQuiz } from "@/components/lesson-quiz";
import { LessonToc } from "@/components/lesson-toc";
import { Button } from "@/components/ui/button";

export function LessonGate({
  lesson,
  toc,
  children,
}: {
  lesson: Lesson;
  toc: TocEntry[];
  children: React.ReactNode;
}) {
  const { completed, isLoaded, markCompleted } = useProgress();

  // Pager: una sección por pantalla. Índices 0..toc.length-1 = secciones;
  // índice toc.length = paso final (quiz o, si ya está completa, el cierre).
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const articleRef = useRef<HTMLDivElement>(null);

  const onLast = activeIndex >= toc.length;

  // Muestra solo la sección activa. children es un prop estable (MDX renderizado
  // en server), así que React no re-renderiza esos nodos al cambiar activeIndex:
  // togglear display imperativamente es seguro aquí.
  // ponytail: DOM toggle de secciones pre-envueltas; subir a compile por-sección si se necesita transición por elemento.
  useEffect(() => {
    const sections = articleRef.current?.querySelectorAll<HTMLElement>(".lesson-section");
    if (!sections) return;
    sections.forEach((el, i) => {
      const show = i === activeIndex;
      el.style.display = show ? "" : "none";
      if (show) {
        el.classList.remove("section-enter");
        void el.offsetWidth; // reinicia la animación de entrada
        el.classList.add("section-enter");
      }
    });
  }, [activeIndex, isLoaded]);

  if (!isLoaded) return null;

  const status = getLessonStatus(lesson, completed);

  if (status === "locked") {
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-semibold">Esta lección está bloqueada</h1>
        <p className="mt-2 max-w-md text-muted-foreground">
          Completa la lección anterior y su quiz para desbloquear esta.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Volver al inicio</Link>
        </Button>
      </main>
    );
  }

  const previous = getPreviousLesson(lesson.slug);
  const next = getNextLesson(lesson.slug);
  const nextStatus = next ? getLessonStatus(next, completed) : undefined;
  const isCompleted = status === "completed";
  const courseProgress = (completed.length / lessons.length) * 100;

  // Cambia de paso y lleva el scroll al inicio del contenido (la nueva sección
  // arranca arriba, no a mitad de pantalla).
  const go = (i: number) => {
    setActiveIndex(i);
    requestAnimationFrame(() => {
      // El paso final (quiz/cierre) es corto: arranca arriba de la página, no a
      // mitad de pantalla. Las secciones sí hacen scroll a su inicio.
      if (i >= toc.length) window.scrollTo({ top: 0, behavior: "smooth" });
      else articleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <main
      className="mx-auto w-full max-w-6xl flex-1 px-6 py-16"
      style={{ "--lesson-accent": lesson.accent } as React.CSSProperties}
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        ← Volver al inicio
      </Link>

      <div className="mt-6 lg:grid lg:grid-cols-[260px_1fr] lg:gap-20">
        {/* Sidebar de progreso + TOC (solo escritorio, sticky durante el scroll) */}
        <aside className="hidden lg:block">
          <div className="sticky top-8 flex flex-col gap-6">
            <LessonToc toc={toc} activeIndex={activeIndex} onSelect={go} hasQuiz={!isCompleted} />

            {/* Progreso del curso + navegación entre lecciones */}
            <div className="border-t border-border pt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Tu progreso
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${courseProgress}%`, backgroundColor: "rgb(var(--lesson-accent))" }}
                />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {completed.length} de {lessons.length} lecciones
              </p>

              <div className="mt-4 flex flex-col gap-2">
                {previous && (
                  <Link
                    href={`/leccion/${previous.slug}`}
                    className="line-clamp-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    ← {previous.title}
                  </Link>
                )}
                {next &&
                  (nextStatus !== "locked" ? (
                    <Link
                      href={`/leccion/${next.slug}`}
                      className="line-clamp-1 text-sm font-medium transition-colors"
                      style={{ color: "rgb(var(--lesson-accent))" }}
                    >
                      {next.title} →
                    </Link>
                  ) : (
                    <span className="inline-flex items-start gap-1.5 text-sm text-muted-foreground">
                      <Lock className="mt-0.5 h-3 w-3 shrink-0" />
                      <span className="line-clamp-1">{next.title}</span>
                    </span>
                  ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <span>{lesson.level}</span>
            <span aria-hidden>·</span>
            <span>{lesson.duration}</span>
          </div>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {lesson.title}
          </h1>

          {/* TOC colapsado (solo móvil/tablet) */}
          <details className="mt-6 rounded-xl border border-border bg-card p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-medium">
              Contenido de la lección
            </summary>
            <div className="mt-4">
              <LessonToc toc={toc} activeIndex={activeIndex} onSelect={go} hasQuiz={!isCompleted} />
            </div>
          </details>

          <article
            ref={articleRef}
            className={`prose prose-neutral prose-lg mt-8 max-w-none scroll-mt-24 prose-headings:font-display prose-headings:font-semibold prose-p:leading-relaxed prose-p:text-foreground/90 prose-li:text-foreground/90 prose-strong:text-foreground prose-blockquote:border-primary ${
              onLast ? "hidden" : ""
            }`}
          >
            {children}
          </article>

          {/* Controles del pager (mientras se recorren las secciones) */}
          {!onLast && (
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-6">
              <Button
                variant="outline"
                disabled={activeIndex === 0}
                onClick={() => go(activeIndex - 1)}
              >
                ← Anterior
              </Button>
              <span className="text-sm text-muted-foreground">
                Sección {activeIndex + 1} de {toc.length}
              </span>
              <Button onClick={() => go(activeIndex + 1)}>
                {activeIndex === toc.length - 1 ? "Ir al test →" : "Siguiente →"}
              </Button>
            </div>
          )}

          {/* Paso final: quiz (si falta) o cierre (si ya está completa) */}
          {onLast && (
            <>
              {!isCompleted ? (
                <div className="border-t border-border pt-6">
                  <LessonQuiz
                    lesson={lesson}
                    onPass={() => {
                      markCompleted(lesson.slug);
                      setModalOpen(true);
                      // Sube al inicio para que el cierre quede centrado, no pegado al footer.
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-border bg-card p-6">
                  <h2 className="font-display text-lg font-semibold">Lección completada</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Ya diste esta lección por vista. Sigue con la siguiente o repásala cuando quieras.
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  variant="outline"
                  className="h-auto whitespace-normal py-2 leading-snug"
                  onClick={() => go(toc.length - 1)}
                >
                  ← Volver a las secciones
                </Button>

                {isCompleted &&
                  (next ? (
                    <Button asChild className="h-auto whitespace-normal py-2 leading-snug">
                      <Link href={`/leccion/${next.slug}`}>Siguiente: {next.title} →</Link>
                    </Button>
                  ) : (
                    <Button asChild>
                      <Link href="/completado">Ver mi resultado →</Link>
                    </Button>
                  ))}
              </div>
            </>
          )}
        </div>
      </div>

      <LessonCompleteModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        next={next ? { title: next.title, slug: next.slug } : undefined}
      />
    </main>
  );
}
