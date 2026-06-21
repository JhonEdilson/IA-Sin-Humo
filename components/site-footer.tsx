import Link from "next/link";
import { NotebookText, Share2, Mail } from "lucide-react";

const EXPLORA = [
  { label: "Todos los cursos", href: "/#syllabus" },
  { label: "Mentores", href: "#" },
  { label: "Casos de éxito", href: "#" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-foreground text-background">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 sm:grid-cols-3">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <NotebookText className="h-6 w-6 text-primary" />
            <span className="font-display text-xl font-bold">IA sin humo</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-background/70">
            Aprende a usar la IA en tu negocio con guías claras, sin jerga y sin
            promesas vacías.
          </p>
        </div>

        <div>
          <p className="font-pixel text-lg uppercase tracking-wide text-background/60">Explora</p>
          <ul className="mt-3 space-y-2 text-sm">
            {EXPLORA.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-background/85 transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-pixel text-lg uppercase tracking-wide text-background/60">Síguenos</p>
          <div className="mt-3 flex gap-3">
            <a href="#" aria-label="Compartir" className="flex h-9 w-9 items-center justify-center rounded-md border border-background/30 text-background/85 transition-colors hover:border-primary hover:text-primary">
              <Share2 className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Correo" className="flex h-9 w-9 items-center justify-center rounded-md border border-background/30 text-background/85 transition-colors hover:border-primary hover:text-primary">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-background/10">
        <p className="mx-auto max-w-6xl px-6 py-4 text-center text-xs text-background/50">
          © {new Date().getFullYear()} IA sin humo. Radicalmente transparente.
        </p>
      </div>
    </footer>
  );
}
