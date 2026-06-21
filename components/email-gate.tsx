"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function EmailGate({ onSuccess }: { onSuccess: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot: invisible para humanos
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("loading");

    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, consent, website }),
    });

    if (!response.ok) {
      setStatus("error");
      return;
    }

    onSuccess(email.trim().toLowerCase());
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="font-display text-lg font-semibold">Para continuar, déjanos tu correo</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Lo usamos para guardar tu progreso y avisarte de nuevas lecciones. Sin spam.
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
          <Label htmlFor="email-gate-email">Correo electrónico</Label>
          <Input
            id="email-gate-email"
            type="email"
            required
            placeholder="tu@negocio.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex items-start gap-2">
          <input
            id="email-gate-consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-input"
          />
          <Label htmlFor="email-gate-consent" className="text-sm font-normal leading-snug text-muted-foreground">
            Acepto el tratamiento de mis datos según la{" "}
            <Link href="/privacidad" className="text-primary underline-offset-2 hover:underline">
              política de privacidad
            </Link>
            .
          </Label>
        </div>

        {status === "error" && (
          <p className="text-sm text-destructive">
            Algo salió mal. Intenta de nuevo en un momento.
          </p>
        )}

        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Guardando..." : "Continuar"}
        </Button>
      </form>
    </div>
  );
}
