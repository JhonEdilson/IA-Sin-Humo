import { ExternalLink } from "lucide-react";

export type Quote = {
  quote: string; // cita textual en su idioma original (así es verificable)
  gloss: string; // glosa de apoyo en español
  author: string;
  role: string;
  href: string; // fuente verificable de la cita
};

export function QuoteCard({ quote, gloss, author, role, href }: Quote) {
  return (
    <figure className="flex h-full flex-col rounded-xl border-2 border-foreground bg-card p-6 shadow-[3px_3px_0_0_rgb(var(--foreground))]">
      <blockquote className="flex-1">
        <p className="font-display text-lg font-semibold leading-snug">
          &ldquo;{quote}&rdquo;
        </p>
        <p className="mt-2 text-sm italic text-muted-foreground">{gloss}</p>
      </blockquote>

      <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
        <div className="min-w-0">
          <p className="font-semibold leading-tight">{author}</p>
          <p className="truncate text-sm text-muted-foreground">{role}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="sr-only">Ver fuente de la cita de {author}</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </figcaption>
    </figure>
  );
}
