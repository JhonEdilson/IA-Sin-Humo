"use client";

import { useState } from "react";
import Link from "next/link";
import { Flame } from "lucide-react";
import { Confetti } from "@/components/ui/confetti";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

// Flama: GIF pixel en loop si existe el asset; si no, fallback al ícono Flame.
// Asset a soltar: public/img/flame.gif
function FlameMark() {
  const [ok, setOk] = useState(true);
  if (!ok) {
    return (
      <Flame className="flare-mark h-20 w-20 text-amber-200" strokeWidth={2.25} />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/img/flame.gif"
      alt=""
      width={104}
      height={104}
      className="pixelated h-[104px] w-[104px] object-contain drop-shadow-[0_0_14px_rgba(251,191,36,0.75)]"
      onError={() => setOk(false)}
    />
  );
}

export function LessonCompleteModal({
  open,
  onOpenChange,
  next,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  next?: { title: string; slug: string };
}) {
  return (
    <>
      {open && (
        <Confetti
          className="pointer-events-none fixed inset-0 z-[80]"
          options={{
            particleCount: 100,
            spread: 78,
            startVelocity: 38,
            origin: { y: 0.42 },
            ticks: 220,
            colors: ["#fbbf24", "#f59e0b", "#b45309", "#ef4444", "#fde68a"],
            shapes: ["square"],
            scalar: 1.1,
          }}
        />
      )}

      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          {/* Banda superior cálida con la flama (estilo "Update Notice" en clave Flare) */}
          <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-b from-amber-400 via-orange-500 to-amber-600">
            {/* Trama pixel sutil para que la banda no se vea plana */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,0,0,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.25) 1px, transparent 1px)",
                backgroundSize: "8px 8px",
              }}
              aria-hidden
            />
            <FlameMark />
          </div>

          <div className="px-6 py-6 text-center">
            <DialogTitle>¡Encendiste otra!</DialogTitle>
            <DialogDescription className="mx-auto mt-2 max-w-xs">
              Diste esta lección por vista. Mantén la racha y sigue con la siguiente.
            </DialogDescription>

            <div className="mt-6 flex flex-col gap-3">
              {next ? (
                <Link
                  href={`/leccion/${next.slug}`}
                  className="inline-flex h-auto items-center justify-center rounded-lg border-2 border-primary bg-primary px-5 py-3 font-pixel text-[1.15rem] tracking-wide text-primary-foreground shadow-[0_0_24px_rgba(180,83,9,0.45)] transition-all hover:shadow-[0_0_30px_rgba(180,83,9,0.7)]"
                >
                  Siguiente: {next.title} →
                </Link>
              ) : (
                <Link
                  href="/completado"
                  className="inline-flex h-auto items-center justify-center rounded-lg border-2 border-primary bg-primary px-5 py-3 font-pixel text-[1.15rem] tracking-wide text-primary-foreground shadow-[0_0_24px_rgba(180,83,9,0.45)] transition-all hover:shadow-[0_0_30px_rgba(180,83,9,0.7)]"
                >
                  Ver mi resultado →
                </Link>
              )}

              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Quedarme aquí
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
