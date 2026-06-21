"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "ia-sin-humo:cookies-accepted";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 px-6 py-4 backdrop-blur">
      <div className="mx-auto flex max-w-2xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Usamos cookies básicas y, si nos dejas tu correo, guardamos tu progreso del curso.{" "}
          <Link href="/privacidad" className="text-primary underline-offset-2 hover:underline">
            Ver política de privacidad
          </Link>
          .
        </p>
        <Button
          size="sm"
          onClick={() => {
            window.localStorage.setItem(STORAGE_KEY, "true");
            setVisible(false);
          }}
        >
          Entendido
        </Button>
      </div>
    </div>
  );
}
