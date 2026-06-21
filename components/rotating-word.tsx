"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Cicla una frase con crossfade suave. Inline-friendly (a diferencia de
 * MorphingText, que es un bloque con alturas fijas). Para el remate del titular.
 */
export function RotatingWord({
  words,
  className,
  interval = 2600,
}: {
  words: string[];
  className?: string;
  interval?: number;
}) {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setShow(false);
      setTimeout(() => {
        setI((p) => (p + 1) % words.length);
        setShow(true);
      }, 250);
    }, interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span
      className={cn(
        "inline-block transition-all duration-300",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1",
        className
      )}
    >
      {words[i]}
    </span>
  );
}
