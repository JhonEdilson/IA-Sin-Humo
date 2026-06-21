"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, useInView } from "motion/react";
import { Repeat, Clock, AlertTriangle, TrendingUp, type LucideIcon } from "lucide-react";
import { AnimatedListItem } from "@/components/ui/animated-list";

type Criterio = {
  label: string;
  subtitle: string;
  icon: LucideIcon;
  // ponytail: clase literal (no concatenada) para que el JIT de Tailwind no la purgue
  iconBg: string;
};

const CRITERIA: Criterio[] = [
  { label: "Se repite seguido", subtitle: "Mismo proceso, una y otra vez", icon: Repeat, iconBg: "bg-blue-500" },
  { label: "Consume tiempo manual", subtitle: "Horas que podrías recuperar", icon: Clock, iconBg: "bg-amber-500" },
  { label: "Genera errores", subtitle: "Errores que cuestan caro", icon: AlertTriangle, iconBg: "bg-red-500" },
  { label: "Necesita escalar", subtitle: "Crece sin contratar más gente", icon: TrendingUp, iconBg: "bg-teal-600" },
];

function Criterion({ label, subtitle, icon: Icon, iconBg }: Criterio) {
  return (
    <div className="flex w-full items-center gap-4 rounded-xl border-2 border-foreground bg-card px-4 py-3 shadow-[3px_3px_0_0_rgb(var(--foreground))]">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white ${iconBg}`}>
        <Icon className="h-5 w-5" strokeWidth={2.5} />
      </span>
      <div className="min-w-0">
        <p className="font-semibold leading-tight">{label}</p>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}

/**
 * Revela las tarjetas una a una de arriba hacia abajo: cada nueva se añade al final.
 * (El AnimatedList de Magic UI apila al revés —más nueva arriba—, por eso aquí hacemos
 * el reveal a mano reusando solo el wrapper de animación AnimatedListItem.)
 */
function RevealList({ items, delay = 700 }: { items: Criterio[]; delay?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= items.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), delay);
    return () => clearTimeout(t);
  }, [count, items.length, delay]);

  return (
    <div className="flex flex-col gap-4">
      <AnimatePresence>
        {items.slice(0, count).map((c) => (
          <AnimatedListItem key={c.label}>
            <Criterion {...c} />
          </AnimatedListItem>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function Automatizable() {
  // El AnimatedList arranca su timer al montarse, así que solo lo montamos cuando
  // la sección entra al viewport. once: true → la animación corre una sola vez.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-28">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-pixel text-2xl uppercase tracking-wide text-primary">
            ¿Esto se automatiza?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Usa nuestra regla de oro para saber si una tarea merece delegarse a una
            IA o a un script, antes de invertir un peso.
          </p>
          <div className="mt-5 rounded-lg border-2 border-dashed border-primary/50 bg-accent px-4 py-3">
            <p className="font-medium text-foreground">
              Nota: <span className="italic">&ldquo;Si cumple 2 de 4, automatízalo.&rdquo;</span>
            </p>
          </div>
        </div>

        {/* min-h reserva el alto para que no haya salto de layout antes de montar la lista */}
        <div ref={ref} className="min-h-[320px]">
          {inView && <RevealList items={CRITERIA} />}
        </div>
      </div>
    </section>
  );
}
