"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

// Acento de la lección (teal en que-es-la-ia) vía CSS var -> auto-colorea.
const ACCENT = "rgb(var(--lesson-accent))";
const ACCENT_FADE = "rgb(var(--lesson-accent) / 0.35)";

// Predicción ilustrativa: "trigal" es por mucho la más probable.
const PREDS = [
  { word: "trigal", p: 0.92 },
  { word: "campo", p: 0.05 },
  { word: "prado", p: 0.03 },
];

/**
 * Muestra a la IA como un autocompletar: la frase queda abierta y "trigal"
 * aparece como la siguiente palabra más probable, con un ranking de candidatos.
 * Reveal al scroll (una vez) + replay al hover. Respeta reduced-motion.
 */
export function AutocompletePrediccion() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion() ?? false;
  const [hoverKey, setHoverKey] = useState(0);
  const show = inView || reduce;
  const t = (d: number) => (reduce ? { duration: 0 } : { delay: d, duration: 0.4 });

  return (
    <figure ref={ref} className="not-prose my-8">
      <div
        className="rounded-xl border border-foreground/15 bg-card p-5"
        onMouseEnter={() => !reduce && setHoverKey((k) => k + 1)}
      >
        <div key={hoverKey}>
          {/* Caja tipo "input" con la frase abierta + sugerencia */}
          <div className="rounded-lg border border-foreground/15 bg-background px-4 py-3 text-lg leading-relaxed">
            Tres tristes tigres comían trigo en un{" "}
            <motion.span
              className="font-medium"
              style={{ color: ACCENT }}
              initial={{ opacity: 0 }}
              animate={{ opacity: show ? 1 : 0 }}
              transition={t(0.6)}
            >
              trigal
            </motion.span>
            <motion.span
              aria-hidden
              className="ml-0.5 inline-block h-5 w-0.5 translate-y-1"
              style={{ background: ACCENT }}
              animate={reduce ? { opacity: 1 } : { opacity: [1, 0] }}
              transition={reduce ? { duration: 0 } : { duration: 0.7, repeat: Infinity }}
            />
          </div>

          {/* Ranking de la siguiente palabra */}
          <div className="mt-4 space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Siguiente palabra más probable
            </p>
            {PREDS.map((pred, i) => (
              <motion.div
                key={pred.word}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -8 }}
                animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                transition={t(0.8 + i * 0.15)}
              >
                <span
                  className={i === 0 ? "w-16 text-sm font-semibold" : "w-16 text-sm text-muted-foreground"}
                  style={i === 0 ? { color: ACCENT } : undefined}
                >
                  {pred.word}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-foreground/10">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: i === 0 ? ACCENT : ACCENT_FADE }}
                    initial={{ width: 0 }}
                    animate={{ width: show ? `${pred.p * 100}%` : 0 }}
                    transition={reduce ? { duration: 0 } : { delay: 0.9 + i * 0.15, duration: 0.6 }}
                  />
                </div>
                <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">
                  {Math.round(pred.p * 100)}%
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">
        La IA no &ldquo;sabe&rdquo;: predice la siguiente palabra más probable.
      </figcaption>
    </figure>
  );
}
