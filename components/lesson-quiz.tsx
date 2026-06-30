"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, PartyPopper, XCircle } from "lucide-react";
import { QUIZ_PASS_THRESHOLD, type Lesson } from "@/lib/curriculum";
import { Button } from "@/components/ui/button";
import { shuffle } from "@/lib/shuffle";

type QuizResult = {
  questionId: string;
  correct: boolean;
  correctIndex: number;
  explanation: string;
};

export function LessonQuiz({
  lesson,
  onPass,
}: {
  lesson: Lesson;
  onPass: () => void;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(lesson.quiz.map(() => null));
  const [results, setResults] = useState<QuizResult[] | null>(null);
  const [score, setScore] = useState(0);

  // Orden de presentación de las opciones por pregunta (índices originales). Identidad en el
  // primer render (SSR-safe), barajado tras montar para no dejar la correcta siempre en el medio.
  const [order, setOrder] = useState<number[][]>(() =>
    lesson.quiz.map((q) => q.options.map((_, i) => i)),
  );
  useEffect(() => {
    setOrder(lesson.quiz.map((q) => shuffle(q.options.map((_, i) => i))));
  }, [lesson.slug]);

  const allAnswered = answers.every((answer) => answer !== null);

  // v1: calificación 100% client-side. lesson.quiz ya trae correctIndex + explanation;
  // sin red, sin email. El registro/gating server-side vuelve en v2 con Supabase.
  function handleSubmit() {
    const graded = lesson.quiz.map((question, i) => ({
      questionId: question.id,
      correct: answers[i] === question.correctIndex,
      correctIndex: question.correctIndex,
      explanation: question.explanation,
    }));
    const nextScore = graded.filter((r) => r.correct).length / graded.length;

    setResults(graded);
    setScore(nextScore);

    if (nextScore >= QUIZ_PASS_THRESHOLD) onPass();
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="font-display text-lg font-semibold">Comprobemos lo que aprendiste</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {lesson.quiz.length} preguntas · con 70% das la lección por vista · puedes reintentar las
        veces que quieras.
      </p>

      <div className="mt-6 flex flex-col gap-6">
        {lesson.quiz.map((question, qIndex) => {
          const result = results?.[qIndex];

          return (
            <fieldset key={question.id}>
              <legend className="text-sm font-medium leading-relaxed">
                {qIndex + 1}. {question.question}
              </legend>

              <div className="mt-3 flex flex-col gap-2">
                {order[qIndex].map((oIndex) => {
                  const option = question.options[oIndex];
                  const selected = answers[qIndex] === oIndex;
                  const showCorrect = result && oIndex === result.correctIndex;
                  const showIncorrectSelection = result && selected && !result.correct;

                  return (
                    <button
                      key={oIndex}
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => prev.map((a, i) => (i === qIndex ? oIndex : a)));
                        setResults(null);
                      }}
                      className={`flex items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                        selected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40"
                      } ${showCorrect ? "border-green-600 bg-green-50" : ""} ${
                        showIncorrectSelection ? "border-destructive bg-destructive/5" : ""
                      }`}
                    >
                      <span>{option}</span>
                      {showCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />}
                      {showIncorrectSelection && <XCircle className="h-4 w-4 shrink-0 text-destructive" />}
                    </button>
                  );
                })}
              </div>

              {result && (
                <p className="mt-2 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {result.correct ? "Correcto. " : "No era esa. "}
                  </span>
                  {result.explanation}
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      {results && score >= QUIZ_PASS_THRESHOLD ? (
        <p className="mt-6 flex items-center gap-2 text-sm font-medium text-green-700">
          <PartyPopper className="h-4 w-4" /> ¡Pasaste! Ya puedes seguir con la siguiente lección.
        </p>
      ) : (
        <Button className="mt-6" disabled={!allAnswered} onClick={handleSubmit}>
          {results ? "Reintentar" : "Calificar"}
        </Button>
      )}
    </div>
  );
}
