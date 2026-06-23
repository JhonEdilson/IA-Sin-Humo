"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RotatingWord } from "@/components/rotating-word";

type Fly = {
  id: number;
  left: number; // % horizontal
  top: number; // % vertical
  dx: number; // deriva idle px
  dy: number;
  size: number;
  dur: number;
  delay: number;
};

// Generadas en cliente (useEffect) para no romper la hidratación con Math.random.
function makeFlies(n: number): Fly[] {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    dx: (Math.random() * 2 - 1) * 32,
    dy: (Math.random() * 2 - 1) * 32,
    size: 5 + Math.random() * 6,
    dur: 4 + Math.random() * 4,
    delay: Math.random() * 3,
  }));
}

/**
 * Hero con campo de luciérnagas: parten flotando por todo el fondo (idle drift +
 * parpadeo) y, al hacer hover/focus en el CTA, se retraen hacia el botón; al salir,
 * vuelven a dispersarse. Client component para compartir el estado de hover entre
 * el botón y las partículas, y para medir la posición del botón.
 */
export function HeroSection() {
  const [flies, setFlies] = useState<Fly[]>([]);
  const [attract, setAttract] = useState(false);
  // "activated" se enciende con un pequeño delay tras el hover, para que coincida
  // con la llegada de las luciérnagas al botón (sensación de que se activó).
  const [activated, setActivated] = useState(false);
  const [dims, setDims] = useState({ w: 0, h: 0, bx: 0, by: 0 });
  const containerRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  // Accesibilidad/performance: sin animación si el usuario la reduce; y solo corre
  // el loop idle mientras el hero está en viewport (no quema main thread al scrollear).
  const reduce = useReducedMotion();
  const inView = useInView(containerRef, { amount: 0.1 });

  useEffect(() => setFlies(makeFlies(reduce ? 0 : 32)), [reduce]);

  useEffect(() => {
    if (!attract) {
      setActivated(false);
      return;
    }
    const t = setTimeout(() => setActivated(true), 420);
    return () => clearTimeout(t);
  }, [attract]);

  // Mide el contenedor y el centro del botón (para calcular el destino de cada luciérnaga).
  useEffect(() => {
    const measure = () => {
      const c = containerRef.current?.getBoundingClientRect();
      if (!c) return;
      const b = btnRef.current?.getBoundingClientRect();
      setDims({
        w: c.width,
        h: c.height,
        bx: b ? b.left + b.width / 2 - c.left : c.width / 2,
        by: b ? b.top + b.height / 2 - c.top : c.height * 0.72,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [flies]);

  const on = () => setAttract(true);
  const off = () => setAttract(false);

  return (
    <section
      ref={containerRef}
      className="relative isolate -mt-16 flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <Image
        src="/img/hero-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pixelated object-cover -z-20"
      />
      {/* Glow radial centrado: levanta el texto oscuro sin un panel duro. */}
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_50%_at_50%_42%,rgba(250,249,245,0.80),rgba(250,249,245,0.30)_55%,transparent_80%)]"
        aria-hidden
      />

      {/* Campo de luciérnagas (detrás del texto, sobre el fondo). */}
      <div className="pointer-events-none absolute inset-0 -z-[5]" aria-hidden>
        {flies.map((f) => {
          const baseX = (f.left / 100) * dims.w;
          const baseY = (f.top / 100) * dims.h;
          return (
            <motion.span
              key={f.id}
              className="absolute rounded-full bg-amber-300"
              style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                width: f.size,
                height: f.size,
                boxShadow: `0 0 ${f.size * 1.8}px ${f.size * 0.8}px rgba(251, 191, 36, 0.75)`,
              }}
              animate={
                attract
                  ? { x: dims.bx - baseX, y: dims.by - baseY, scale: 0.6, opacity: 1 }
                  : inView
                    ? { x: [0, f.dx, 0], y: [0, f.dy, 0], opacity: [0.3, 1, 0.3] }
                    : { x: 0, y: 0, opacity: 0.3 }
              }
              transition={
                attract
                  ? { type: "spring", stiffness: 55, damping: 13 }
                  : inView
                    ? { duration: f.dur, repeat: Infinity, ease: "easeInOut", delay: f.delay }
                    : { duration: 0.3 }
              }
            />
          );
        })}
      </div>

      <div className="relative max-w-3xl pt-16">
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-card/90 px-4 py-1.5 font-pixel text-base uppercase tracking-widest text-foreground shadow-[3px_3px_0_0_rgb(var(--foreground))]">
          Aprendizaje estructurado
        </span>

        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-7xl">
          IA para dueños de negocios,
          <br />
          <RotatingWord
            words={["simple.", "sin humo.", "aplicable hoy."]}
            className="italic text-primary"
          />
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg font-medium text-foreground/80">
          Aprende a integrar inteligencia artificial en tu empresa con guías
          prácticas, claras y sin jerga técnica. No es magia, es automatización.
        </p>

        <div className="mt-9 flex justify-center">
          <Button
            asChild
            className={cn(
              "h-auto rounded-lg border-2 px-7 py-3 font-pixel text-lg tracking-wide backdrop-blur-md transition-all duration-300",
              activated
                ? "border-primary bg-primary text-primary-foreground shadow-[0_0_30px_rgba(180,83,9,0.7)]"
                : "border-foreground/45 bg-card/30 text-foreground shadow-sm hover:bg-card/45"
            )}
          >
            <Link
              ref={btnRef}
              href="/leccion/que-es-la-ia"
              onMouseEnter={on}
              onMouseLeave={off}
              onFocus={on}
              onBlur={off}
            >
              Empezar a aprender
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
