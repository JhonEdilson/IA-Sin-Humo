// v2: requiere Supabase. En v1 la captura va por Formspree (components/subscribe-box.tsx) y
// este endpoint queda dormido. Reactivar al migrar la captura de vuelta a Supabase.
import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { rateLimit, clientIp } from "@/lib/rate-limit";

export const CONSENT_VERSION = "1.0";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SubscribeSchema = z.object({
  email: z.string().trim().toLowerCase().regex(EMAIL_REGEX),
  consent: z.literal(true),
  // honeypot: campo oculto que un humano nunca llena; si viene con texto, es un bot.
  website: z.string().optional(),
});

export async function POST(request: Request) {
  // v1: la captura va por Formspree (components/subscribe-box.tsx). Sin Supabase este
  // endpoint no opera; devolver 410 evita un 500-generator público. Reactivar en v2.
  if (!process.env.SUPABASE_URL) {
    return NextResponse.json({ error: "No disponible." }, { status: 410 });
  }

  if (!rateLimit(`subscribe:${clientIp(request)}`, 5, 60_000)) {
    return NextResponse.json({ error: "Demasiados intentos. Espera un momento." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = SubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }
  // Bot detectado por honeypot: respondemos genérico sin tocar la base de datos.
  if (parsed.data.website) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const { email } = parsed.data;

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("subscribers")
    .upsert(
      {
        email,
        consent_at: new Date().toISOString(),
        consent_version: CONSENT_VERSION,
        source: "web",
      },
      { onConflict: "email" }
    )
    .select("id, email")
    .single();

  if (error) {
    return NextResponse.json({ error: "No se pudo guardar el registro." }, { status: 500 });
  }

  return NextResponse.json({ subscriberId: data.id, email: data.email });
}
