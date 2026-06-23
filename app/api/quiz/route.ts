// v2: requiere Supabase. En v1 el quiz califica client-side (components/lesson-quiz.tsx) y
// este endpoint queda dormido. Reactivar al volver el gating + registro de intentos.
import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { QUIZ_PASS_THRESHOLD, getLessonBySlug, lessons } from "@/lib/curriculum";
import { rateLimit, clientIp } from "@/lib/rate-limit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_SLUGS = new Set(lessons.map((lesson) => lesson.slug));

const QuizSchema = z.object({
  email: z.string().trim().toLowerCase().regex(EMAIL_REGEX),
  lessonSlug: z.string(),
  answers: z.array(z.number().int().nonnegative()),
});

export async function POST(request: Request) {
  // v1: sin Supabase configurado este endpoint no opera. Devolver 410 evita que sea
  // un 500-generator público reachable. Reactivar en v2 al volver el gating.
  if (!process.env.SUPABASE_URL) {
    return NextResponse.json({ error: "No disponible." }, { status: 410 });
  }

  if (!rateLimit(`quiz:${clientIp(request)}`, 10, 60_000)) {
    return NextResponse.json({ error: "Demasiados intentos. Espera un momento." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = QuizSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }
  const { email, lessonSlug, answers } = parsed.data;

  if (!VALID_SLUGS.has(lessonSlug)) {
    return NextResponse.json({ error: "Lección inválida." }, { status: 400 });
  }

  const lesson = getLessonBySlug(lessonSlug)!;

  // zod ya garantizó enteros >= 0; aquí validamos la forma específica de la lección.
  const validAnswers =
    answers.length === lesson.quiz.length &&
    answers.every((answer, i) => answer < lesson.quiz[i].options.length);

  if (!validAnswers) {
    return NextResponse.json({ error: "Respuestas inválidas." }, { status: 400 });
  }

  const results = lesson.quiz.map((question, i) => ({
    questionId: question.id,
    correct: answers[i] === question.correctIndex,
    correctIndex: question.correctIndex,
    explanation: question.explanation,
  }));

  const score = results.filter((r) => r.correct).length / results.length;
  const passed = score >= QUIZ_PASS_THRESHOLD;

  const supabase = getSupabaseAdmin();

  const { data: subscriber, error: subscriberError } = await supabase
    .from("subscribers")
    .select("id")
    .eq("email", email)
    .single();

  if (subscriberError || !subscriber) {
    return NextResponse.json({ error: "Suscriptor no encontrado." }, { status: 404 });
  }

  const { count } = await supabase
    .from("quiz_attempts")
    .select("id", { count: "exact", head: true })
    .eq("subscriber_id", subscriber.id)
    .eq("lesson_slug", lessonSlug);

  const { error: attemptError } = await supabase.from("quiz_attempts").insert({
    subscriber_id: subscriber.id,
    lesson_slug: lessonSlug,
    answers,
    score,
    passed,
    attempt_no: (count ?? 0) + 1,
  });

  if (attemptError) {
    return NextResponse.json({ error: "No se pudo guardar el intento." }, { status: 500 });
  }

  if (passed) {
    const { error: progressError } = await supabase.from("progress").upsert(
      {
        subscriber_id: subscriber.id,
        lesson_slug: lessonSlug,
        status: "completed",
        completed_at: new Date().toISOString(),
      },
      { onConflict: "subscriber_id,lesson_slug" }
    );

    if (progressError) {
      return NextResponse.json({ error: "No se pudo guardar el progreso." }, { status: 500 });
    }
  }

  return NextResponse.json({ score, passed, results });
}
