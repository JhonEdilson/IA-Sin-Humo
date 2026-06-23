"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowDown, ChefHat, ConciergeBell } from "lucide-react";

// Acento azul de la lección "automatización vs agente".
const ACCENT = "#2563EB";

// Posiciones (en % de la imagen 1024x572) de cada overlay. Ajustadas a diag-chef.png.
const STEPS = [
  { n: 1, left: "8%", top: "16%" },
  { n: 2, left: "8%", top: "49%" },
  { n: 3, left: "8%", top: "79%" },
];
const DOWN_ARROWS = [
  { left: "17%", top: "33%" },
  { left: "17%", top: "65%" },
];

function Badge({ n, delay, reduce }: { n: number; delay: number; reduce: boolean }) {
  return (
    <motion.span
      className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-white shadow-md ring-2 ring-white"
      style={{ background: ACCENT }}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={reduce ? { duration: 0 } : { delay, duration: 0.4, type: "spring", bounce: 0.45 }}
    >
      {n}
    </motion.span>
  );
}

function Overlay({ reduce }: { reduce: boolean }) {
  const t = (delay: number) => (reduce ? { duration: 0 } : { delay, duration: 0.4 });
  return (
    <>
      {STEPS.map((s, i) => (
        <div
          key={s.n}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: s.left, top: s.top }}
        >
          <Badge n={s.n} delay={0.1 + i * 0.3} reduce={reduce} />
        </div>
      ))}

      {DOWN_ARROWS.map((a, i) => (
        <motion.div
          key={i}
          className="absolute -translate-x-1/2 -translate-y-1/2 text-foreground/40"
          style={{ left: a.left, top: a.top }}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={t(0.25 + i * 0.3)}
        >
          <ArrowDown className="h-5 w-5" strokeWidth={2.5} />
        </motion.div>
      ))}

      {/* Bocadillo del cliente sobre el mesero */}
      <motion.div
        className="absolute rounded-2xl rounded-bl-sm border border-foreground/15 bg-white px-3 py-1.5 text-xs font-medium shadow-md sm:text-sm"
        style={{ left: "53%", top: "6%", maxWidth: "26%" }}
        initial={{ opacity: 0, y: -6, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={reduce ? { duration: 0 } : { delay: 0.95, duration: 0.4, type: "spring", bounce: 0.4 }}
      >
        &ldquo;Quiero un buen plato de pasta&rdquo;
      </motion.div>

      {/* Flecha curva del bocadillo al plato */}
      <motion.svg
        className="absolute overflow-visible text-foreground/50"
        style={{ left: "60%", top: "22%", width: "12%" }}
        viewBox="0 0 60 60"
        fill="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={t(1.15)}
      >
        <path d="M6 6 q 30 6 36 40" stroke="currentColor" strokeWidth={3} strokeLinecap="round" />
        <path d="M34 40 l8 8 l6 -10" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
    </>
  );
}

/**
 * Sample: arte Gemini (diag-chef.png) como base + overlay animado + marco informativo
 * (encabezados Automatización/Agente arriba, consecuencias abajo) como el coded #4.
 * Dispara al scroll (una vez) y se repite al pasar el cursor (desktop). Respeta reduced-motion.
 */
export function ChefMesero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion() ?? false;
  const [hoverKey, setHoverKey] = useState(0);
  const showOverlay = inView || reduce;
  const footT = (delay: number) => (reduce ? { duration: 0 } : { delay, duration: 0.45 });

  return (
    <figure ref={ref} className="not-prose my-8">
      {/* Arte + overlay animado */}
      <div
        className="relative overflow-hidden rounded-xl border border-foreground/15"
        onMouseEnter={() => !reduce && setHoverKey((k) => k + 1)}
      >
        <Image
          src="/img/lessons/diagChef.png"
          alt="A la izquierda un chef sigue una receta paso a paso; a la derecha un mesero entrega el mismo plato resolviendo el cómo."
          width={1024}
          height={572}
          className="h-auto w-full"
          priority={false}
        />
        {showOverlay && (
          <div key={hoverKey} className="pointer-events-none absolute inset-0">
            <Overlay reduce={reduce} />
          </div>
        )}
      </div>

      {/* Info completa debajo del arte: título + descripción + consecuencia (aparece al final) */}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={showOverlay ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={footT(1.3)}
        >
          <div className="flex items-center gap-2">
            <ChefHat className="h-5 w-5" style={{ color: ACCENT }} />
            <span className="font-pixel text-sm uppercase tracking-wide">Automatización</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Sigue una receta: pasos fijos, en orden. Si cambias el orden o falta un paso, se rompe.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={showOverlay ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={footT(1.45)}
        >
          <div className="flex items-center gap-2">
            <ConciergeBell className="h-5 w-5" style={{ color: ACCENT }} />
            <span className="font-pixel text-sm uppercase tracking-wide" style={{ color: ACCENT }}>
              Agente
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Le das el resultado, no los pasos. Decide el cómo y se adapta si algo cambia.
          </p>
        </motion.div>
      </div>
    </figure>
  );
}
