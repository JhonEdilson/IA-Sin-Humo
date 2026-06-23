"use client";

import { useCallback, useEffect, useState } from "react";
import { lessons, type Lesson } from "@/lib/curriculum";

export type LessonStatus = "locked" | "unlocked" | "completed";

const STORAGE_KEY = "ia-sin-humo:progress";

function readCompleted(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

function writeCompleted(slugs: string[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
}

// ponytail: TEMP — desbloqueo global para revisión visual de las lecciones.
// Poner en false (o quitar este flag y el if de abajo) antes de lanzar para restaurar el gating por quiz.
const UNLOCK_ALL = true;

/**
 * Estado: L1 siempre desbloqueada. Lección N requiere que N-1 esté completada.
 * "completed" tiene prioridad sobre "unlocked" para la misma lección.
 */
export function getLessonStatus(lesson: Lesson, completed: string[]): LessonStatus {
  if (completed.includes(lesson.slug)) return "completed";
  if (UNLOCK_ALL) return "unlocked";
  if (lesson.order === 1) return "unlocked";

  const previous = lessons.find((l) => l.order === lesson.order - 1);
  const previousCompleted = previous ? completed.includes(previous.slug) : true;
  return previousCompleted ? "unlocked" : "locked";
}

/**
 * Lección "en curso" para el landing: la de menor orden que está desbloqueada
 * y aún sin completar. Deriva el estado, no lo persiste (cero storage nuevo).
 */
export function getCurrentLessonSlug(completed: string[]): string | null {
  const current = [...lessons]
    .sort((a, b) => a.order - b.order)
    .find((l) => getLessonStatus(l, completed) === "unlocked");
  return current?.slug ?? null;
}

export function useProgress() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setCompleted(readCompleted());
    setIsLoaded(true);
  }, []);

  const markCompleted = useCallback((slug: string) => {
    setCompleted((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      writeCompleted(next);
      return next;
    });
  }, []);

  return { completed, isLoaded, markCompleted };
}
