"use client";

import { type TocEntry } from "@/lib/toc";
import { cn } from "@/lib/utils";

/**
 * Índice de la lección. Ya no usa scrollspy: refleja el paso activo del pager
 * (activeIndex lo controla LessonGate) y al hacer click salta a esa sección.
 * El paso final (índice = toc.length) es la "Comprobación" (quiz).
 */
export function LessonToc({
  toc,
  activeIndex,
  onSelect,
  hasQuiz,
}: {
  toc: TocEntry[];
  activeIndex: number;
  onSelect: (index: number) => void;
  hasQuiz: boolean;
}) {
  const totalSteps = toc.length + (hasQuiz ? 1 : 0);
  const progress = totalSteps > 1 ? activeIndex / (totalSteps - 1) : 1;

  const itemClass = (active: boolean) =>
    cn(
      "block w-full border-l-2 px-4 py-2.5 text-left text-[15px] leading-snug transition-colors",
      active ? "font-medium" : "border-transparent text-muted-foreground hover:text-foreground"
    );
  const activeStyle = { borderColor: "rgb(var(--lesson-accent))", color: "rgb(var(--lesson-accent))" };

  return (
    <div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${progress * 100}%`, backgroundColor: "rgb(var(--lesson-accent))" }}
        />
      </div>
      <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Paso {Math.min(activeIndex + 1, totalSteps)} de {totalSteps}
      </p>

      <nav aria-label="Secciones de la lección" className="mt-5">
        <ol className="flex flex-col gap-1.5 border-l border-border">
          {toc.map((entry, i) => {
            const isActive = i === activeIndex;
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => onSelect(i)}
                  className={itemClass(isActive)}
                  style={isActive ? activeStyle : undefined}
                >
                  {entry.title}
                </button>
              </li>
            );
          })}
          {hasQuiz && (
            <li>
              <button
                type="button"
                onClick={() => onSelect(toc.length)}
                className={itemClass(activeIndex === toc.length)}
                style={activeIndex === toc.length ? activeStyle : undefined}
              >
                Comprobación
              </button>
            </li>
          )}
        </ol>
      </nav>
    </div>
  );
}
