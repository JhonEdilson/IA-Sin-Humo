"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";

// Acento ámbar de la lección "qué herramienta usar".
const ACCENT = "#B45309";
const LABEL = "#334155"; // slate-700: legible sobre el fondo crema del arte

// Coordenadas en el espacio del arte (viewBox 1024x572). Afinadas contra diag-tuberia.png:
// badge = círculo numerado; target = punto del arte al que apunta el conector.
const NODES = [
  {
    n: 1,
    badge: { x: 110, y: 500 },
    target: { x: 185, y: 235 },
    label: "Entra y se desborda",
    labelX: 146,
    labelY: 508,
    anchor: "start" as const,
  },
  {
    n: 2,
    badge: { x: 455, y: 165 },
    target: { x: 420, y: 320 },
    label: "Atasco (cuello de botella)",
    labelX: 491,
    labelY: 173,
    anchor: "start" as const,
  },
  {
    n: 3,
    badge: { x: 910, y: 80 },
    target: { x: 845, y: 315 },
    label: "Seco: no llega nada",
    labelX: 874,
    labelY: 88,
    anchor: "end" as const,
  },
];

function Overlay({ reduce }: { reduce: boolean }) {
  const t = (delay: number) => (reduce ? { duration: 0 } : { delay, duration: 0.4 });
  return (
    <svg
      viewBox="0 0 1024 572"
      className="absolute inset-0 h-full w-full font-sans"
      fill="none"
    >
      {NODES.map((node, i) => (
        <motion.g
          key={node.n}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={t(0.15 + i * 0.3)}
        >
          {/* conector punteado del badge a la zona del arte */}
          <line
            x1={node.badge.x}
            y1={node.badge.y}
            x2={node.target.x}
            y2={node.target.y}
            stroke={ACCENT}
            strokeWidth={3}
            strokeDasharray="6 7"
            strokeLinecap="round"
          />
          {/* badge numerado */}
          <circle cx={node.badge.x} cy={node.badge.y} r={26} fill="white" stroke={ACCENT} strokeWidth={4} />
          <text
            x={node.badge.x}
            y={node.badge.y + 9}
            fontSize={28}
            fontWeight={700}
            fill={ACCENT}
            textAnchor="middle"
          >
            {node.n}
          </text>
          {/* label */}
          <text
            x={node.labelX}
            y={node.labelY}
            fontSize={24}
            fontWeight={600}
            fill={LABEL}
            textAnchor={node.anchor}
          >
            {node.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

/**
 * Arte Gemini (diag-tuberia.png) como base + overlay animado (badges 1·2·3 + conectores)
 * que se revela al scroll (una vez) y se repite al pasar el cursor (desktop). Respeta
 * reduced-motion. Mismo formato que ChefMesero.
 */
export function TuberiaFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion() ?? false;
  const [hoverKey, setHoverKey] = useState(0);
  const showOverlay = inView || reduce;

  return (
    <figure ref={ref} className="not-prose my-8">
      <div
        className="relative overflow-hidden rounded-xl border border-foreground/15"
        onMouseEnter={() => !reduce && setHoverKey((k) => k + 1)}
      >
        <Image
          src="/img/lessons/diag-tuberia.png"
          alt="Una tubería atascada: el agua entra por un embudo arriba a la izquierda y se desborda, se acumula contra una bola que tapona el centro, y el tramo de la derecha queda seco."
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

      <motion.p
        className="mt-3 text-center text-sm text-muted-foreground"
        initial={{ opacity: 0, y: 6 }}
        animate={showOverlay ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
        transition={reduce ? { duration: 0 } : { delay: 1.1, duration: 0.45 }}
      >
        Meter más trabajo a un proceso atascado no lo hace avanzar: se desborda.
      </motion.p>
    </figure>
  );
}
