"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Crown } from "lucide-react";
import { cn } from "@/lib/utils";

const ACCENT = "rgb(var(--lesson-accent))";

const CARDS = [
  { letter: "R", label: "Rol" },
  { letter: "C", label: "Contexto", king: true },
  { letter: "T", label: "Tarea" },
  { letter: "F", label: "Formato" },
];

/**
 * Las 4 fichas R · C · T · F en fila, con la C resaltada (relleno de acento +
 * corona) como la más importante. Reveal al scroll + replay al hover.
 */
export function FrameworkRctf() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion() ?? false;
  const [hoverKey, setHoverKey] = useState(0);
  const show = inView || reduce;

  return (
    <figure ref={ref} className="not-prose my-8">
      <div
        key={hoverKey}
        className="grid grid-cols-2 gap-3 sm:grid-cols-4"
        onMouseEnter={() => !reduce && setHoverKey((k) => k + 1)}
      >
        {CARDS.map((c, i) => (
          <motion.div
            key={c.letter}
            className={cn(
              "flex flex-col items-center justify-center rounded-xl border p-4 text-center",
              c.king ? "text-white shadow-md" : "border-foreground/15 bg-card"
            )}
            style={c.king ? { background: ACCENT, borderColor: ACCENT } : undefined}
            initial={{ opacity: 0, y: 10 }}
            animate={
              show ? { opacity: 1, y: 0, scale: c.king ? 1.04 : 1 } : { opacity: 0, y: 10 }
            }
            transition={reduce ? { duration: 0 } : { delay: 0.1 + i * 0.12, duration: 0.4 }}
          >
            {c.king && <Crown className="mb-1 h-4 w-4" />}
            <span className="font-display text-3xl font-bold leading-none">{c.letter}</span>
            <span className="mt-1.5 text-sm font-medium">{c.label}</span>
            {c.king && <span className="text-xs opacity-90">el rey</span>}
          </motion.div>
        ))}
      </div>
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">
        El contexto es el rey: es lo que más cambia el resultado, y lo que casi todos se saltan.
      </figcaption>
    </figure>
  );
}
