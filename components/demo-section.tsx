"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { TypingAnimation } from "@/components/ui/typing-animation";

const PROMPT = "Escríbeme un correo para recuperar un cliente que no compra hace 3 meses";
const REPLY = `Asunto: Te tenemos algo pensado, {Nombre}

Hola {Nombre}, noté que hace un tiempo no pasas por acá. Preparé una
propuesta corta para ti, sin compromiso. ¿La miramos esta semana?`;

/**
 * Demo "Háblale a la IA": el prompt se escribe carácter a carácter; al terminar,
 * la respuesta de la IA aparece con fade-in. Enseña el concepto mostrándolo.
 */
export function DemoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4, once: true });
  const [showReply, setShowReply] = useState(false);

  // Revela la respuesta ~tras lo que tarda en escribirse el prompt.
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setShowReply(true), PROMPT.length * 35 + 600);
    return () => clearTimeout(t);
  }, [inView]);

  return (
    <section id="demo" className="mx-auto w-full max-w-3xl px-6 py-20 sm:py-28">
      <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
        Háblale a la IA
      </h2>
      <p className="mt-2 text-center text-muted-foreground">
        No necesitas saber de tecnología. Solo pedir bien.
      </p>

      <div ref={ref} className="mt-8 rounded-2xl border-2 border-foreground bg-card p-5 shadow-[6px_6px_0_0_rgb(var(--foreground))] sm:p-7">
        {/* Mensaje del usuario */}
        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm text-primary-foreground">
            <TypingAnimation
              duration={35}
              showCursor={false}
              startOnView
              className="text-sm font-normal leading-relaxed"
            >
              {PROMPT}
            </TypingAnimation>
          </div>
        </div>

        {/* Respuesta de la IA */}
        {showReply && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-4 flex justify-start"
          >
            <div className="max-w-[90%] whitespace-pre-line rounded-2xl rounded-bl-sm border border-border bg-muted px-4 py-3 text-sm leading-relaxed text-foreground">
              {REPLY}
            </div>
          </motion.div>
        )}
      </div>

      <p className="mt-4 text-center font-pixel text-lg uppercase tracking-wide text-muted-foreground">
        Así de simple. Sin cursos de 40 horas.
      </p>
    </section>
  );
}
