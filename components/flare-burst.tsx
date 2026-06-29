"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

// Chispas que salen en círculo desde el centro (celebración al pasar el quiz).
const SPARKS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  return { x: Math.cos(angle) * 150, y: Math.sin(angle) * 150, delay: (i % 5) * 0.03 };
});

/**
 * Ráfaga "flare" de un solo disparo: un anillo que se expande + chispas ámbar.
 * Reusa motion/react (ya es dependencia), sin librería de confetti. Respeta
 * prefers-reduced-motion. El padre la apaga vía onDone tras ~1.5s.
 */
export function FlareBurst({ show, onDone }: { show: boolean; onDone: () => void }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(onDone, 1500);
    return () => clearTimeout(t);
  }, [show, onDone]);

  if (!show || reduce) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center"
      aria-hidden
    >
      <motion.div
        className="absolute h-24 w-24 rounded-full bg-amber-300/40"
        initial={{ scale: 0, opacity: 0.8 }}
        animate={{ scale: 3.2, opacity: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
      {SPARKS.map((s, i) => (
        <motion.span
          key={i}
          className="absolute h-2.5 w-2.5 rounded-full bg-amber-400"
          style={{ boxShadow: "0 0 12px 4px rgba(251,191,36,0.85)" }}
          initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
          animate={{ x: s.x, y: s.y, scale: 0, opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: s.delay }}
        />
      ))}
    </div>
  );
}
