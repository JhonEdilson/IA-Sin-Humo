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

/**
 * v1 (curso abierto): todas las lecciones desbloqueadas. "completed" se conserva para
 * la barra de progreso y el check. El gating por quiz vuelve en v2 con Supabase.
 */
export function getLessonStatus(lesson: Lesson, completed: string[]): LessonStatus {
  if (completed.includes(lesson.slug)) return "completed";
  return "unlocked";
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
