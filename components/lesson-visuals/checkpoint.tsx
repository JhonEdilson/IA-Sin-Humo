"use client";

import { useState } from "react";
import { CheckCircle2, HelpCircle, XCircle } from "lucide-react";

/**
 * Chequeo inline: mini-pregunta de opción múltiple con feedback instantáneo.
 * Se autoría dentro del .mdx, p.ej.:
 *   <Checkpoint
 *     question="¿La IA 'sabe' o 'predice'?"
 *     options={["Sabe la respuesta", "Predice la siguiente palabra"]}
 *     answer={1}
 *     explanation="Predice patrones; no consulta una verdad."
 *   />
 * NO gatea el avance (solo el quiz final cuenta). Es para mantener la atención activa.
 */
export function Checkpoint({
  question,
  options,
  answer,
  explanation,
}: {
  question: string;
  options: string[];
  answer: number;
  explanation?: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;

  return (
    <div
      className="not-prose my-6 rounded-xl border border-border bg-card p-5"
      style={{ borderLeftColor: "rgb(var(--lesson-accent))", borderLeftWidth: 4 }}
    >
      <p className="flex items-center gap-2 text-sm font-semibold">
        <HelpCircle className="h-4 w-4" style={{ color: "rgb(var(--lesson-accent))" }} />
        Comprobación rápida
      </p>
      <p className="mt-2 text-[15px] font-medium leading-snug">{question}</p>

      <div className="mt-3 flex flex-col gap-2">
        {options.map((opt, i) => {
          const isPicked = picked === i;
          const isAnswer = i === answer;
          return (
            <button
              key={i}
              type="button"
              disabled={done}
              onClick={() => setPicked(i)}
              className={`flex items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${
                done && isAnswer
                  ? "border-green-600 bg-green-50"
                  : done && isPicked
                    ? "border-destructive bg-destructive/5"
                    : "border-border hover:border-primary/40"
              }`}
            >
              <span>{opt}</span>
              {done && isAnswer && <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />}
              {done && isPicked && !isAnswer && (
                <XCircle className="h-4 w-4 shrink-0 text-destructive" />
              )}
            </button>
          );
        })}
      </div>

      {done && (
        <p className="mt-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">
            {picked === answer ? "Correcto. " : "Casi. "}
          </span>
          {explanation}
        </p>
      )}
    </div>
  );
}
