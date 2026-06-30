// Fisher-Yates inmutable. Para barajar el orden de opciones de quiz/checkpoint sin sesgo
// (sort(() => Math.random() - 0.5) no es uniforme). La aleatorización es solo de presentación.
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
