import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lessons } from "@/lib/curriculum";
import { CourseCard } from "@/components/course-card";
import { Button } from "@/components/ui/button";

// Página interna de referencia visual. No se indexa ni se enlaza desde el sitio.
export const metadata: Metadata = {
  title: "Guía visual — ia-sin-humo",
  robots: { index: false, follow: false },
};

/** Muestra de color con su nombre y valor. */
function Swatch({ name, value, varName }: { name: string; value: string; varName?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="h-16 w-full rounded-xl border border-border"
        style={{ backgroundColor: value }}
      />
      <p className="text-sm font-medium text-foreground">{name}</p>
      <p className="text-xs text-muted-foreground">{varName ?? value}</p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="font-display text-sm font-medium uppercase tracking-widest text-muted-foreground">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function EstiloPage() {
  // Guía visual interna: excluida del deploy público (404 en producción, viva en dev).
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="relative isolate mx-auto w-full max-w-5xl flex-1 px-6 py-20">
      <div className="landing-aura" aria-hidden />

      <header>
        <p className="font-display text-sm font-medium uppercase tracking-widest text-primary">
          Guía visual
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Tema Kairos — light, cálido, anti-hype
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Fuente única de verdad del lenguaje visual. Aprobar esta página = aprobar la dirección.
          Light mode (como Notion), card con banner ilustrado arriba (como Codédex), gamificación
          mínima. Ilustración híbrida: base flat cálida + acentos retro-pixel sutiles.
        </p>
      </header>

      {/* ── Paleta base ── */}
      <Section title="Paleta base">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          <Swatch name="Fondo (crema)" value="#FAF9F5" varName="--background" />
          <Swatch name="Panel / card (blanco)" value="#FFFFFF" varName="--card" />
          <Swatch name="Ámbar (acento/CTA)" value="#B45309" varName="--primary" />
          <Swatch name="Tinta (navy)" value="#0B0F1A" varName="--foreground" />
          <Swatch name="Muted (texto suave)" value="#646E7D" varName="--muted-foreground" />
          <Swatch name="Borde" value="#E2DCCF" varName="--border" />
        </div>
        <p className="mt-5 max-w-2xl text-sm text-muted-foreground">
          Patrón de 3 capas: fondo crema → paneles blancos → acento ámbar solo en lo accionable.
          El ámbar #B45309 cumple contraste AA (4.5:1) sobre crema y con texto blanco encima.
        </p>
      </Section>

      {/* ── Acento por lección ── */}
      <Section title="Acento por lección">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {lessons.map((lesson) => (
            <Swatch
              key={lesson.slug}
              name={lesson.level}
              value={`rgb(${lesson.accent})`}
              varName={`rgb(${lesson.accent})`}
            />
          ))}
        </div>
        <p className="mt-5 max-w-2xl text-sm text-muted-foreground">
          Cada lección tiene un acento (teal · violeta · ámbar · azul) que tiñe su banner, la barra
          del título de sección y la barra de progreso. Se inyecta como <code>--lesson-accent</code>.
        </p>
      </Section>

      {/* ── Tipografía ── */}
      <Section title="Tipografía">
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <p className="font-display text-5xl font-semibold tracking-tight">Titular display</p>
          <p className="font-display text-2xl font-semibold">Subtítulo de sección</p>
          <p className="text-lg text-foreground/90">
            Cuerpo de texto: párrafos cómodos de leer, ritmo con comas, frases directas. Este es el
            tamaño del cuerpo en las lecciones.
          </p>
          <p className="text-sm text-muted-foreground">
            Texto secundario / pies de imagen / metadatos (nivel · duración).
          </p>
        </div>
      </Section>

      {/* ── Cards de curso ── */}
      <Section title="Cards de curso (banner arriba)">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <CourseCard lesson={lessons[0]} href="#" status="completed" />
          </li>
          <li>
            <CourseCard lesson={lessons[1]} href="#" status="unlocked" />
          </li>
          <li>
            <CourseCard lesson={lessons[2]} href="#" status="locked" />
          </li>
        </ul>
        <p className="mt-5 max-w-2xl text-sm text-muted-foreground">
          Tres estados: completada (pill con check + acento), desbloqueada (pill &quot;Empezar&quot;), bloqueada
          (atenuada + candado). El banner es hoy un ícono sobre gradiente; en Fase 3 pasa a ilustración.
        </p>
      </Section>

      {/* ── Sección de lección ── */}
      <Section title="Sección de lección">
        <div
          className="lesson-section"
          style={{ "--lesson-accent": lessons[0].accent } as React.CSSProperties}
        >
          <h3 className="font-display text-xl font-semibold">¿Por qué inventa?: la IA no &quot;sabe&quot;, predice</h3>
          <p className="mt-3 text-foreground/90">
            Cada <code>## </code> de una lección se envuelve en una card con borde, sombra y una barra
            de acento a la izquierda del título. Así las secciones combinan con las cards de curso.
          </p>
        </div>
      </Section>

      {/* ── Botones y pills ── */}
      <Section title="Botones y pills">
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <Button size="lg">Empezar gratis</Button>
          <Button variant="outline">← Lección anterior</Button>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
            Empezar →
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            Bloqueada
          </span>
        </div>
      </Section>

      {/* ── Barra de progreso ── */}
      <Section title="Progreso (gamificación mínima)">
        <div className="max-w-sm rounded-2xl border border-border bg-card p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Tu progreso
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
            <div className="h-full w-1/2 rounded-full bg-primary" />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">2 de 4 lecciones</p>
          <p className="mt-3 text-xs text-muted-foreground">
            Sin XP, niveles ni insignias. Solo progreso claro.
          </p>
        </div>
      </Section>

      {/* ── Estilo de ilustración ── */}
      <Section title="Estilo de ilustración (híbrido)">
        <div className="grid gap-6 sm:grid-cols-[1fr_1.2fr] sm:items-start">
          <div
            className="flex h-44 items-center justify-center rounded-2xl border border-dashed border-border text-center text-sm text-muted-foreground"
            style={{ background: "linear-gradient(160deg, rgb(13 148 136 / 0.18), rgb(13 148 136 / 0.04))" }}
          >
            Muestra de banner ilustrado
            <br />
            (pendiente de generar — Gemini)
          </div>
          <div className="text-sm text-foreground/90">
            <p className="font-medium">Híbrido = base flat cálida + acentos retro-pixel sutiles.</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">
              <li>Paleta atada al acento de la lección + crema de fondo.</li>
              <li>Formas simples, amables, planas; sin sombras realistas.</li>
              <li>Un guiño pixel (un objeto, un borde, una textura), NO una escena de videojuego.</li>
              <li>Escenas calmadas y concretas, legibles a 240px de ancho.</li>
              <li>NO: estética dev/gamer, 3D, degradados recargados, stock corporativo.</li>
            </ul>
            <p className="mt-3 text-muted-foreground">
              Ver <code>docs/ESTILO-VISUAL.md</code> para el prompt de Gemini y el de Stitch.
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
