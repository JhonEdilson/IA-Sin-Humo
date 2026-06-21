import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { type Lesson } from "@/lib/curriculum";
import { cn } from "@/lib/utils";

type Status = "completed" | "in-progress" | "unlocked" | "locked";

/**
 * Tarjeta de lección, estilo retro bold: borde grueso navy + sombra dura offset
 * (neo-brutalist), eyebrow en fuente pixel, sin banner ilustrado. Presentacional
 * (sin hooks): la usan el landing (Syllabus) y dentro de lecciones.
 */
export function CourseCard({
  lesson,
  status = "unlocked",
  href,
}: {
  lesson: Lesson;
  status?: Status;
  href: string;
}) {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";
  const isCurrent = status === "in-progress";

  const card = (
    <div
      className={cn(
        "group relative flex h-full flex-col rounded-lg bg-card p-5 transition-all",
        isLocked
          ? "border-2 border-dashed border-border"
          : "border-2 border-foreground shadow-[4px_4px_0_0_rgb(var(--foreground))] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[6px_6px_0_0_rgb(var(--foreground))]"
      )}
    >
      {/* Eyebrow pixel: nivel · duración */}
      <p
        className={cn(
          "font-pixel text-base uppercase tracking-wide",
          isLocked ? "text-muted-foreground" : "text-primary"
        )}
      >
        {lesson.level} · {lesson.duration}
      </p>

      <h3
        className={cn(
          "mt-2 font-display text-xl font-bold leading-snug",
          isLocked && "text-muted-foreground",
          isCompleted && "text-muted-foreground line-through decoration-2"
        )}
      >
        {lesson.title}
      </h3>

      <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">{lesson.summary}</p>

      <div className="mt-4 border-t border-border pt-3">
        {isLocked ? (
          <span className="inline-flex items-center gap-1.5 font-pixel text-base uppercase text-muted-foreground">
            <Lock className="h-3.5 w-3.5" /> Bloqueada
          </span>
        ) : isCompleted ? (
          <span className="inline-flex items-center gap-1.5 font-pixel text-base uppercase text-teal-600">
            <CheckCircle2 className="h-4 w-4" /> Completada
          </span>
        ) : isCurrent ? (
          <span className="inline-flex items-center gap-1.5 font-pixel text-base uppercase text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden /> En curso
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-pixel text-base uppercase text-foreground">
            Empezar
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </div>
  );

  if (isLocked) {
    return (
      <div aria-disabled="true" className="group cursor-default">
        {card}
      </div>
    );
  }

  return (
    <Link
      href={href}
      className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {card}
    </Link>
  );
}
