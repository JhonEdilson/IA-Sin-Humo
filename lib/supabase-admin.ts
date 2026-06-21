import "server-only";
import { createClient } from "@supabase/supabase-js";

// Cliente server-only con la service-role key. Activa RLS pero la
// service-role key la ignora — por eso NUNCA debe llegar al cliente.
// Usar únicamente desde API routes (app/api/**/route.ts).
export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en el entorno.");
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
  });
}
