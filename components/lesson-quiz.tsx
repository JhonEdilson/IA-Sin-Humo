"use client";

import { useState } from "react";
import { CheckCircle2, PartyPopper, XCircle } from "lucide-react";
import { type Lesson } from "@/lib/curriculum";
import { Button } from "@/components/ui/button";

type QuizResult = {
  questionId: string;
  correct: boolean;
  correctIndex: number;
  explanation: string;
};

export function LessonQuiz({
  lesson,
  email,
  onPass,
}: {
  lesson: Lesson;
  email: string;
  onPass: () => void;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(lesson.quiz.map(() => null));
  const [results, setResults] = useState<QuizResult[] | null>(null);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  const allAnswered = answers.every((answer) => answer !== null);

  async function handleSubmit() {
    setStatus("loading");

    const response = await fetch("/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, lessonSlug: lesson.slug, answers }),
    });

    if (!response.ok) {
      setStatus("error");
      return;
    }

    const data = await response.json();
    setResults(data.results);
    setScore(data.score);
    setStatus("idle");

    if (data.passed) onPass();
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="font-display text-lg font-semibold">Comprobemos lo que aprendiste</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {lesson.quiz.length} preguntas · necesitas 70% para desbloquear la siguiente lección · puedes
        reintentar las veces que quieras.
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
                {question.options.map((option, oIndex) => {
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

      {status === "error" && (
        <p className="mt-4 text-sm text-destructive">Algo salió mal. Intenta de nuevo en un momento.</p>
      )}

      {results && score >= 0.7 ? (
        <p className="mt-6 flex items-center gap-2 text-sm font-medium text-green-700">
          <PartyPopper className="h-4 w-4" /> ¡Pasaste! Acabas de desbloquear la siguiente lección.
        </p>
      ) : (
        <Button
          className="mt-6"
          disabled={!allAnswered || status === "loading"}
          onClick={handleSubmit}
        >
          {status === "loading" ? "Calificando..." : results ? "Reintentar" : "Calificar"}
        </Button>
      )}
    </div>
  );
}
