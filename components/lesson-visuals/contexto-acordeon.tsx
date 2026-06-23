"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { HelpCircle, BookOpenCheck } from "lucide-react";

// Acento de la lección (violeta en como-hablarle) vía CSS var.
const ACCENT = "rgb(var(--lesson-accent))";

/**
 * Arte Gemini (diag-contexto.png) como base + overlay: una píldora por escena
 * ("Sin contexto" / "Con contexto") + bloque de info de 2 columnas debajo.
 * Mismo formato que ChefMesero (comparación antes/después). Reveal al scroll +
 * replay al hover. Respeta reduced-motion.
 */
export function ContextoAcordeon() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion() ?? false;
  const [hoverKey, setHoverKey] = useState(0);
  const show = inView || reduce;
  const t = (d: number) => (reduce ? { duration: 0 } : { delay: d, duration: 0.4 });
  const footT = (d: number) => (reduce ? { duration: 0 } : { delay: d, duration: 0.45 });

  return (
    <figure ref={ref} className="not-prose my-8">
      <div
        className="relative overflow-hidden rounded-xl border border-foreground/15"
        onMouseEnter={() => !reduce && setHoverKey((k) => k + 1)}
      >
        <Image
          src="/img/lessons/diag-context.png"
          alt="A la izquierda una persona confundida frente al portátil con un cuaderno en blanco (sin contexto); a la derecha la misma persona, segura, con una carpeta llena de datos de su negocio a la mano (con contexto)."
          width={508}
          height={281}
          className="h-auto w-full"
          priority={false}
        />
        {show && (
          <div key={hoverKey} className="pointer-events-none absolute inset-0">
            <motion.span
              className="absolute rounded-full border border-foreground/20 bg-white/90 px-2.5 py-1 text-xs font-medium shadow-sm sm:text-sm"
              style={{ left: "5%", top: "6%" }}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={t(0.2)}
            >
              Sin contexto
            </motion.span>
            <motion.span
              className="absolute right-[5%] rounded-full px-2.5 py-1 text-xs font-medium text-white shadow-sm sm:text-sm"
              style={{ top: "6%", background: ACCENT }}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={t(0.5)}
            >
              Con contexto
            </motion.span>
          </div>
        )}
      </div>

      {/* Info debajo del arte: dos columnas (igual que ChefMesero) */}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={footT(0.8)}
        >
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-muted-foreground" />
            <span className="font-pixel text-sm uppercase tracking-wide">Sin contexto</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            La IA adivina con lo general. Respuestas genéricas que toca reescribir.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={footT(0.95)}
        >
          <div className="flex items-center gap-2">
            <BookOpenCheck className="h-5 w-5" style={{ color: ACCENT }} />
            <span className="font-pixel text-sm uppercase tracking-wide" style={{ color: ACCENT }}>
              Con contexto
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Le das los datos de tu negocio. Respuestas a tu medida, listas para usar.
          </p>
        </motion.div>
      </div>
    </figure>
  );
}
