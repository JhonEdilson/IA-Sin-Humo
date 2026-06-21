import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative isolate flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-32 text-center">
      <Image
        src="/img/hero-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="pixelated object-cover -z-20"
      />
      <div className="absolute inset-0 -z-10 bg-background/40" aria-hidden />
      <div className="rounded-xl border-4 border-foreground bg-card/95 px-8 py-10 shadow-[8px_8px_0_0_rgb(var(--foreground))]">
        <p className="font-pixel text-7xl leading-none tracking-widest text-primary sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold">
          Esta página se perdió en el mapa
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
          La ruta que buscas no existe o se movió. Volvamos a terreno conocido.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-6 bg-foreground font-pixel text-base tracking-wide text-background hover:bg-foreground/90"
        >
          <Link href="/">Volver al inicio</Link>
        </Button>
      </div>
    </main>
  );
}
