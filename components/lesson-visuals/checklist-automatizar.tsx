"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";

const ACCENT = "rgb(var(--lesson-accent))";

const ITEMS = [
  { t: "Se repite", d: "la haces muchas veces, no una vez al año" },
  { t: "Te consume tiempo", d: "suma horas a la semana" },
  { t: "Es propensa a errores", d: "hecha a mano, se cometen fallos" },
  { t: "Escalable", d: "con el triple de trabajo, dolería el triple" },
];

/**
 * Checklist de los 4 filtros para decidir si vale la pena automatizar, con los
 * checks marcándose en secuencia y la regla "al menos 2 de 4" al pie.
 * Reveal al scroll + replay al hover.
 */
export function ChecklistAutomatizar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion() ?? false;
  const [hoverKey, setHoverKey] = useState(0);
  const show = inView || reduce;

  return (
    <figure ref={ref} className="not-prose my-8">
      <div
        key={hoverKey}
        className="rounded-xl border border-foreground/15 bg-card p-5"
        onMouseEnter={() => !reduce && setHoverKey((k) => k + 1)}
      >
        <ul className="flex flex-col gap-3">
          {ITEMS.map((it, i) => (
            <motion.li
              key={it.t}
              className="flex items-start gap-3"
              initial={{ opacity: 0, x: -8 }}
              animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
              transition={reduce ? { duration: 0 } : { delay: 0.1 + i * 0.15, duration: 0.35 }}
            >
              <motion.span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-white"
                style={{ background: ACCENT }}
                initial={{ scale: 0 }}
                animate={{ scale: show ? 1 : 0 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { delay: 0.2 + i * 0.15, type: "spring", bounce: 0.5, duration: 0.4 }
                }
              >
                <Check className="h-4 w-4" strokeWidth={3} />
              </motion.span>
              <div>
                <p className="font-medium">{it.t}</p>
                <p className="text-sm text-muted-foreground">{it.d}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <motion.p
          className="mt-5 inline-flex items-center rounded-full border px-3 py-1.5 text-sm font-medium"
          style={{
            borderColor: "rgb(var(--lesson-accent) / 0.3)",
            background: "rgb(var(--lesson-accent) / 0.08)",
            color: ACCENT,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: show ? 1 : 0 }}
          transition={reduce ? { duration: 0 } : { delay: 0.2 + ITEMS.length * 0.15, duration: 0.4 }}
        >
          Regla: al menos 2 de 4 para que valga la pena.
        </motion.p>
      </div>
    </figure>
  );
}
