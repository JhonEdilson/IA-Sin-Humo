"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NotebookText } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV = [
  { label: "Syllabus", href: "/#syllabus" },
  { label: "Demo", href: "/#demo" },
  { label: "Testimonios", href: "/#testimonios" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contacto", href: "/#contacto" },
];

export function SiteHeader() {
  // Transparente sobre el hero; al scrollear se vuelve barra blanca fija.
  const [scrolled, setScrolled] = useState(false);
  // Estado de hover del CTA via JS (clases planas), para evitar que el hover:
  // de CSS choque con el variant por defecto del Button.
  const [ctaOn, setCtaOn] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // El modo translúcido (texto blanco) solo aplica sobre el hero del home. En el resto
  // de páginas el header arranca sólido para que el nav sea legible sobre el fondo claro.
  const pathname = usePathname();
  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-colors duration-300",
        solid
          ? "border-b border-border bg-background/90 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2",
            solid ? "text-foreground" : "text-white"
          )}
        >
          <NotebookText className={cn("h-6 w-6", solid ? "text-primary" : "text-white")} />
          <span className="font-display text-xl font-bold tracking-tight">IA sin humo</span>
        </Link>

        <nav className="hidden items-center gap-7 font-pixel text-[1.35rem] md:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "transition-colors hover:text-primary",
                solid ? "text-muted-foreground" : "text-white/90"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button
          asChild
          className={cn(
            "h-auto rounded-lg border-2 px-5 py-2 font-pixel text-[1.1rem] tracking-wide shadow-sm backdrop-blur-md transition-all duration-300",
            ctaOn
              ? "border-primary bg-primary text-primary-foreground shadow-[0_0_24px_rgba(180,83,9,0.6)]"
              : "border-foreground/45 bg-card/30 text-foreground"
          )}
        >
          <Link
            href="/leccion/que-es-la-ia"
            onMouseEnter={() => setCtaOn(true)}
            onMouseLeave={() => setCtaOn(false)}
            onFocus={() => setCtaOn(true)}
            onBlur={() => setCtaOn(false)}
          >
            Empezar a aprender
          </Link>
        </Button>
      </div>
    </header>
  );
}
