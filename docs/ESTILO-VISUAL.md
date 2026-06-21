# ESTILO VISUAL — ia-sin-humo

> Spec del lenguaje visual + prompts de generación. La versión viva y navegable es la página `/estilo`.
> Decisiones (2026-06-16): light Kairos · ilustración híbrida · gamificación mínima.

## Tokens (resumen — fuente: `app/globals.css`)

| Rol | Valor | Variable |
|---|---|---|
| Fondo (crema) | `#FAF9F5` | `--background` |
| Panel / card | `#FFFFFF` | `--card` |
| Ámbar (acento/CTA) | `#B45309` | `--primary` |
| Tinta (navy) | `#0B0F1A` | `--foreground` |
| Texto suave | `#646E7D` | `--muted-foreground` |
| Borde | `#E2DCCF` | `--border` |
| Radio | `0.75rem` (cards `1rem`) | `--radius` |

Acentos por lección: teal `13 148 136` · violeta `124 58 237` · ámbar `180 83 9` · azul `37 99 235`.
Patrón 3 capas: fondo crema → paneles blancos → ámbar solo en lo accionable.

## Ilustración — estilo híbrido

**Base flat cálida + acentos retro-pixel sutiles.** Ni full pixel-gamer (Codédex), ni 100% Notion.

Reglas:
- Paleta atada al **acento de la lección** + crema de fondo + tinta navy para contornos.
- Formas simples, planas, amables. Sin sombras realistas, sin 3D, sin degradados recargados.
- **Un** guiño pixel por imagen (un objeto pixelado, un borde dentado, una textura) — no la escena entera.
- Escenas calmadas y concretas (objetos, metáforas del curso), legibles a 240px de ancho.
- Sin texto dentro de la imagen. Sin estética dev/gamer ni stock corporativo.

### Prompt Gemini — plantilla de banner de lección

```
Flat vector illustration for a course lesson banner, warm and friendly, educational tone.
Subject: {ESCENA/METÁFORA DE LA LECCIÓN}.
Color palette: {COLOR DE ACENTO} as the dominant hue, cream (#FAF9F5) background, dark navy (#0B0F1A) line accents. Limited palette, 4-5 colors max.
Style: simple flat shapes, no realistic shadows, no 3D, no gradients. Add ONE subtle retro-pixel-art accent on a single element (e.g. a pixelated object or a dithered edge) — the rest stays smooth flat.
Composition: centered, calm, wide banner format, lots of breathing room, readable when small.
No text, no words, no letters in the image.
```

### Banner de muestra (L1 — acento teal) para fijar el look

```
Flat vector illustration for a course lesson banner, warm and friendly, educational tone.
Subject: a small friendly taxi driving along a winding road toward a destination flag on a calm hill — a "mental map" feeling.
Color palette: teal (rgb 13 148 136) as the dominant hue, cream (#FAF9F5) background, dark navy (#0B0F1A) line accents. Limited palette, 4-5 colors max.
Style: simple flat shapes, no realistic shadows, no 3D, no gradients. Add ONE subtle retro-pixel-art accent: make the destination flag pixel-art style. The rest stays smooth flat.
Composition: centered, calm, wide banner format, lots of breathing room, readable when small.
No text, no words, no letters in the image.
```

> Banners = ilustración a sangre completa (llenan el rectángulo), NO necesitan transparencia.
> Los ejemplos DENTRO de la lección (token, trabalenguas) SÍ pueden necesitar fondo limpio →
> aplicar chroma-key (memoria `reference_gemini_icon_transparency`). Crudos → `temp/`, finales → `public/img/lessons/`.

## Prompt Stitch — generar mockups de interfaz

Pegar en Stitch (Google) para generar landing + página de lección y comparar direcciones:

```
Design a clean, editorial landing page and a lesson-reader page for "IA sin humo", a no-hype
AI course in Spanish for non-technical small-business owners in Colombia.

Theme (light): cream background #FAF9F5, white cards, single amber accent #B45309 for CTAs and
links, dark navy text #0B0F1A. Serif display font for headings, clean sans-serif for body.
Generous but compact spacing (not huge empty side margins). Friendly, trustworthy, anti-hype —
NOT a designer portfolio, NOT dark, NOT gamer/dev aesthetic.

Landing: a two-column hero (serif headline left, friendly flat illustration right) + a grid of
course cards. Each course card has an illustrated banner on top, a small uppercase eyebrow
(level · duration), a serif title, a short description, and a status pill ("Empezar", "Completada",
"Bloqueada"). Each card uses a per-lesson accent color (teal, violet, amber, blue).

Lesson reader: left sticky sidebar with a table of contents and a simple course-progress bar
(no XP, no badges, no levels), and a wide content column with the lesson title and body sections,
each section as a white card with a left accent bar.

Illustrations: warm flat vector style with a subtle retro-pixel accent on one element. UI copy in Spanish.
```

## Espaciado

Columna de contenido legible (lecturas a ~`max-w-3xl`/`prose`), landing a `max-w-5xl`. Evitar los
márgenes laterales exagerados de las capturas de marketing de Notion — a 90% de zoom real es más compacto.


