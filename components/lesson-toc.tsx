"use client";

import { type TocEntry } from "@/lib/toc";
import { scrollToSection, useActiveSection } from "@/lib/use-active-section";
import { cn } from "@/lib/utils";

export function LessonToc({ toc }: { toc: TocEntry[] }) {
  const ids = toc.map((entry) => entry.id);
  const activeId = useActiveSection(ids);
  const activeIndex = Math.max(0, ids.indexOf(activeId ?? ids[0]));
  const progress = toc.length > 1 ? activeIndex / (toc.length - 1) : 1;

  return (
    <div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${progress * 100}%`, backgroundColor: "rgb(var(--lesson-accent))" }}
        />
      </div>
      <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Sección {activeIndex + 1} de {toc.length}
      </p>

      <nav aria-label="Secciones de la lección" className="mt-5">
        <ol className="flex flex-col gap-1.5 border-l border-border">
          {toc.map((entry) => {
            const isActive = entry.id === activeId;
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(entry.id)}
                  className={cn(
                    "block w-full border-l-2 px-4 py-2.5 text-left text-[15px] leading-snug transition-colors",
                    isActive
                      ? "font-medium"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                  style={
                    isActive
                      ? { borderColor: "rgb(var(--lesson-accent))", color: "rgb(var(--lesson-accent))" }
                      : undefined
                  }
                >
                  {entry.title}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
