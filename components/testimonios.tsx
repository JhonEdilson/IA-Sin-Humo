import { QuoteCard, type Quote } from "@/components/ui/quote-card";

// Citas reales y verificables de referentes de IA/automatización (original + glosa en español).
// No son testimonios del curso: son voces del campo. Cada una enlaza a su fuente.
const QUOTES: Quote[] = [
  {
    quote: "The hottest new programming language is English.",
    gloss: "El lenguaje más potente para usar la IA ya no es código: es tu idioma.",
    author: "Andrej Karpathy",
    role: "Co-fundador de OpenAI",
    href: "https://x.com/karpathy/status/1617979122625712128",
  },
  {
    quote: "AI is the new electricity.",
    gloss: "La IA va a transformar cada industria, como lo hizo la electricidad.",
    author: "Andrew Ng",
    role: "Fundador de Coursera, Stanford",
    href: "https://x.com/AndrewYNg/status/735874952008589312",
  },
  {
    quote: "Build AI systems, not automations.",
    gloss: "No automatices tareas sueltas: construye sistemas que sostengan tu negocio.",
    author: "Jack Roberts",
    role: "AI Automations by Jack",
    href: "https://jackroberts.ai/p/build-ai-systems-not-automations",
  },
  {
    quote: "Do not start with AI. Start with workflows.",
    gloss: "No empieces por lo llamativo: primero los procesos claros, luego la IA.",
    author: "Nate Herk",
    role: "AI Automation, fundador de Uppit AI",
    href: "https://www.youtube.com/@nateherk",
  },
];

export function Testimonios() {
  return (
    <section id="testimonios" className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-28">
      <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
        Lo que dicen los que sí saben
      </h2>
      <p className="mt-2 text-center text-muted-foreground">
        No es hype nuestro. Es lo que comparten quienes ya construyen con IA.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {QUOTES.map((q) => (
          <QuoteCard key={q.author} {...q} />
        ))}
      </div>
    </section>
  );
}
