# PROYECTO — ia-sin-humo

> Brief de 1 página. Fuente de verdad del propósito, audiencia y voz del curso.
> Última actualización: 2026-06-16.

## Qué es

Curso **anti-hype** de IA para **dueños de PYME no técnicos** en Colombia.
Enseña con pedagogía **Pareto 80/20**: el 20% del conocimiento que da el 80% del entendimiento.

## Objetivo #1 — Autoridad / marca personal

Posicionar a Jhon como referente claro y sin humo de IA en Colombia.
**Secundario:** captar correos (email gate ya existente) + un CTA hacia auditoría/llamada.
La autoridad manda sobre la captura — no recargar de CTAs.

## Audiencia

Dueños de PYME y personas que quieren empezar pero están **abrumadas por los términos** y
no saben por dónde empezar. **Fundamentos primero.** No técnicos.

## Dolor raíz (validado, del propio Jhon)

Demasiados términos + el mensaje de que "la IA sirve para todo" → no saber **dónde** usarla,
sin un **mapa** de qué aprender primero. El curso es ese mapa.

## Voz

- Anti-hype, directo, conversacional. Español Colombia.
- Analogías concretas: la IA como **taxi** (importa llegar, no el motor), una herramienta como
  **pastilla** (¿qué dolor alivia?), el negocio como **tubería** (destapar el atasco antes de meter más agua).
- Números concretos en **COP**. Cero corporatismos ("sinergia", "potenciar", "robusto").
- Traducir siempre tecnología → resultado de negocio.

## Alcance (vuelta actual)

Actualizar y profundizar las **3 lecciones existentes** con research verificado:
1. Qué es (y qué NO es) la IA — + diccionario sin humo de los términos que importan.
2. Cómo hablarle a la IA — framework RCTF.
3. Qué herramienta/modelo para qué tarea.

Candidatos a lección nueva (se deciden en el temario, no comprometidos): "El mapa: por dónde empezar"
y/o "Qué modelo elegir según tu tarea".

## Fuera de alcance

- Track **builder** (JSON, API, webhook, HTTP, RAG técnico, multi-agente) → módulo futuro separado.
- CMS / Drive sync / Notion → innecesario mientras el contenido sea texto MDX en el repo.
- Expansión a 6-8 / 10+ lecciones → depende de cómo rindan las 3 actualizadas.

## Stack (referencia rápida)

- Prosa: `content/lessons/*.mdx`. Metadata + quiz + acento por lección: `lib/curriculum.ts`.
- Backend funnel: email gate + quiz en Supabase (`lib/supabase-admin.ts`, `app/api/subscribe`, `app/api/quiz`).
- Visual: `app/page.tsx`, `components/lesson-gate.tsx`, `components/course-card.tsx`, `app/globals.css`.
