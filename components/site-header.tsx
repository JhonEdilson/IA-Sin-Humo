"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV = [
  { label: "Cursos", href: "/#cursos" },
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
  // Menú móvil a pantalla completa.
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea el scroll del fondo mientras el overlay está abierto.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // El modo translúcido (texto blanco) solo aplica sobre el hero del home. En el resto
  // de páginas el header arranca sólido para que el nav sea legible sobre el fondo claro.
  const pathname = usePathname();
  const solid = scrolled || pathname !== "/";

  return (
    <>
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
            <Flame className={cn("flare-mark h-5 w-5", solid ? "text-primary" : "text-white")} />
            <span className="font-display text-lg font-bold tracking-tight">Flare</span>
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

          {/* CTA: solo escritorio. En móvil vive dentro del overlay del menú. */}
          <Button
            asChild
            className={cn(
              "hidden h-auto rounded-lg border-2 px-5 py-2 font-pixel text-[1.1rem] tracking-wide shadow-sm backdrop-blur-md transition-all duration-300 md:inline-flex",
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

          {/* Botón hamburguesa: solo móvil. */}
          <button
            type="button"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden",
              solid ? "text-foreground" : "text-white"
            )}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Overlay móvil a pantalla completa. Es HERMANO del header (no hijo) a
          propósito: el backdrop-blur del header crea un containing-block que
          recortaría un `fixed` hijo a la altura de la barra (64px). Fuera del
          header, `inset-0` cubre el viewport real y el fondo blanco tapa todo. */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex h-[100dvh] w-screen flex-col bg-background md:hidden">
          {/* Fondo: paisaje pixel de la landing + velo crema para que el texto oscuro sea legible. */}
          <Image
            src="/img/hero-bg.png"
            alt=""
            fill
            sizes="100vw"
            className="pixelated -z-10 object-cover"
          />
          <div
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_55%_at_50%_42%,rgba(250,249,245,0.82),rgba(250,249,245,0.55)_60%,rgba(250,249,245,0.35))]"
            aria-hidden
          />
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-foreground"
            >
              <Flame className="flare-mark h-5 w-5 text-primary" />
              <span className="font-display text-lg font-bold tracking-tight">Flare</span>
            </Link>
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="flex flex-1 flex-col items-center justify-center gap-8 font-pixel text-2xl">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="px-6 pb-10">
            <Button
              asChild
              className="h-auto w-full rounded-lg border-2 border-primary bg-primary px-5 py-3 font-pixel text-base tracking-wide text-primary-foreground"
            >
              <Link href="/leccion/que-es-la-ia" onClick={() => setMenuOpen(false)}>
                Empezar a aprender
              </Link>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
