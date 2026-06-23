"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, Check, Copy } from "lucide-react";
import { lessons } from "@/lib/curriculum";
import { Button } from "@/components/ui/button";
import { HandIcon } from "@/components/hand-icon";
import { SubscribeBox } from "@/components/subscribe-box";

const SHARE_TEXT = `Acabo de terminar "IA sin humo" 🎓

4 lecciones cortas para entender de verdad qué es la IA, cómo hablarle con resultados, qué herramienta usar (y cuál NO), y cuándo basta una automatización vs. un agente. Sin jerga técnica.

Si tienes una PYME y la IA te suena más a moda que a herramienta útil, te lo recomiendo.`;

export default function CompletadoPage() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(SHARE_TEXT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-6 py-16 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
        <HandIcon slug="badge" alt="" fallback={<Award className="h-10 w-10" />} size={56} />
      </div>

      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Completaste IA sin humo
      </h1>
      <p className="mt-2 max-w-md text-lg text-muted-foreground">
        Ya tienes el mapa mental, el framework para hablarle a la IA, y el criterio para elegir
        (o descartar) herramientas en tu negocio.
      </p>

      <ul className="mt-8 flex w-full flex-col gap-2 text-left">
        {lessons.map((lesson) => (
          <li
            key={lesson.slug}
            className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm"
          >
            <Check
              className="h-4 w-4 shrink-0"
              style={{ color: `rgb(${lesson.accent})` }}
            />
            <span>{lesson.title}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 w-full rounded-xl border border-border bg-card p-6 text-left">
        <h2 className="font-display text-lg font-semibold">Compártelo en LinkedIn</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Copia este texto y pégalo en una publicación. Le sirve a otros dueños de negocio que
          andan igual de perdidos con la IA.
        </p>
        <pre className="mt-4 whitespace-pre-wrap rounded-lg bg-muted p-4 text-sm text-foreground/90">
          {SHARE_TEXT}
        </pre>
        <Button className="mt-4" onClick={handleCopy}>
          <Copy className="h-4 w-4" />
          {copied ? "¡Copiado!" : "Copiar texto"}
        </Button>
      </div>

      <div className="mt-8 w-full text-left">
        <SubscribeBox />
      </div>

      <Button asChild variant="outline" className="mt-8">
        <Link href="/">Volver al inicio</Link>
      </Button>
    </main>
  );
}
