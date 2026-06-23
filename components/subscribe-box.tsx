"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// v1: captura de email vía Formspree (sink sin-DB que no se pausa). El ID es público-safe.
// Sin la env, el componente no renderiza: la app funciona igual y se activa cuando Jhon cree el form.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export function SubscribeBox() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot: invisible para humanos
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  if (!FORMSPREE_ID) return null;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (website) return; // honeypot lleno = bot
    setStatus("loading");

    const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email: email.trim().toLowerCase(), consent }),
    });

    setStatus(response.ok ? "done" : "error");
  }

  if (status === "done") {
    return (
      <div className="rounded-xl border border-border bg-card p-6">
        <p className="flex items-center gap-2 text-sm font-medium text-green-700">
          <CheckCircle2 className="h-4 w-4" /> ¡Listo! Te aviso cuando salgan nuevas lecciones.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="font-display text-lg font-semibold">¿Quieres que te avise de nuevas lecciones?</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Déjame tu correo y te escribo cuando salga algo nuevo. Sin spam.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        {/* Honeypot: fuera de pantalla y oculto a lectores de pantalla. Los bots lo llenan, los humanos no. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="subscribe-email">Correo electrónico</Label>
          <Input
            id="subscribe-email"
            type="email"
            required
            placeholder="tu@negocio.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex items-start gap-2">
          <input
            id="subscribe-consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-input"
          />
          <Label htmlFor="subscribe-consent" className="text-sm font-normal leading-snug text-muted-foreground">
            Acepto el tratamiento de mis datos según la{" "}
            <Link href="/privacidad" className="text-primary underline-offset-2 hover:underline">
              política de privacidad
            </Link>
            .
          </Label>
        </div>

        {status === "error" && (
          <p className="text-sm text-destructive">Algo salió mal. Intenta de nuevo en un momento.</p>
        )}

        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Enviando..." : "Avísame"}
        </Button>
      </form>
    </div>
  );
}
