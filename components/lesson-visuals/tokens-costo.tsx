"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Coins } from "lucide-react";

const ACCENT = "rgb(var(--lesson-accent))";

// "presentación" se parte en dos para mostrar que el token ≈ pedazo, no siempre palabra entera.
const TOKENS = ["Hazme", "una", "present", "ación", "del", "sistema", "solar"];

/**
 * Una frase partida en tokens (chips), cada uno con una etiqueta de costo, para
 * que "token ≈ costo" se vea: más pedazos = se paga más. Reveal al scroll + hover.
 */
export function TokensCosto() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion() ?? false;
  const [hoverKey, setHoverKey] = useState(0);
  const show = inView || reduce;
  const t = (d: number) => (reduce ? { duration: 0 } : { delay: d, duration: 0.35 });

  return (
    <figure ref={ref} className="not-prose my-8">
      <div
        className="rounded-xl border border-foreground/15 bg-card p-5"
        onMouseEnter={() => !reduce && setHoverKey((k) => k + 1)}
      >
        <div key={hoverKey}>
          <div className="flex flex-wrap items-start gap-2">
            {TOKENS.map((tok, i) => (
              <motion.span
                key={i}
                className="inline-flex items-center rounded-md border px-2.5 py-1.5 text-sm"
                style={{
                  borderColor: "rgb(var(--lesson-accent) / 0.3)",
                  background: "rgb(var(--lesson-accent) / 0.07)",
                }}
                initial={{ opacity: 0, y: 6 }}
                animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={t(i * 0.1)}
              >
                {tok}
                <span className="ml-1.5 inline-flex items-center gap-0.5 text-[10px] text-muted-foreground">
                  <Coins className="h-3 w-3" /> 1
                </span>
              </motion.span>
            ))}
          </div>

          <motion.p
            className="mt-4 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: show ? 1 : 0 }}
            transition={t(TOKENS.length * 0.1 + 0.1)}
          >
            <strong className="text-foreground">{TOKENS.length} tokens</strong> en este mensaje. Cada
            pedazo que entra y sale se paga, por eso los mensajes largos cuestan más.
          </motion.p>
        </div>
      </div>
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">
        Token ≈ costo: la IA parte el texto en pedazos y cobra por cada uno.
      </figcaption>
    </figure>
  );
}
