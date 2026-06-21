# Íconos hand-drawn — variante light ("IA sin humo")

Spec para generar el set chico de íconos hand-drawn del sitio vía Gemini
(workflow basado en prompt: Claude escribe el prompt, Jhon genera la imagen
en Gemini y la guarda en `public/icons/<slug>.png`).

Esta es la **variante light** de la spec chalkboard existente en
`~/.claude/skills/content-creator/references/handdrawn-diagram-style.md`
(esa es para thumbnails de LinkedIn, fondo oscuro). Esta variante es para un
sitio en **light mode** — fondo transparente, tinta navy sobre crema.

## Spec visual (fija para los 5 íconos)

- **Fondo:** transparente (PNG con canal alfa). El sitio pone su propio fondo crema detrás.
- **Línea principal:** trazo tipo marcador, navy `#0B0F1A`, grosor consistente
  entre los 5 íconos (no varía de uno a otro).
- **Acento:** ámbar `#B45309` — usar como relleno o resaltado en **una sola**
  zona del dibujo (el "punto focal"), nunca como línea principal.
- **Estilo:** boceto hecho a mano, líneas un poco imperfectas/sueltas (como un
  apunte rápido en una libreta), NO clip-art vectorial perfecto, NO 3D, NO sombras degradadas.
- **Composición:** un solo sujeto centrado, con espacio de aire alrededor
  (no debe tocar los bordes del lienzo).
- **Tamaño:** ~512×512px, cuadrado.
- **Texto:** ninguno. Cero letras, números o logos dentro del dibujo.

## Prompts listos para Gemini

### `l1` — Lección 1: modelo mental (analogía del taxi)

```
A hand-drawn sketch icon of a simple taxi car seen from the side, drawn with
loose, slightly imperfect marker-style outlines in dark navy ink (#0B0F1A) on
a fully transparent background. The taxi's roof sign/light is filled solid in
warm amber (#B45309) as the single accent color — everything else stays
navy line-art. Centered composition with generous empty margin, no shadows,
no gradients, no 3D, no text or letters anywhere. Square 1:1 canvas, ~512x512px.
```

### `l2` — Lección 2: conversación con contexto (bocadillo + acordeón/cheat-sheet)

```
A hand-drawn sketch icon of a speech bubble next to a small folded
cheat-sheet/accordion card with a few horizontal lines representing notes,
drawn with loose marker-style outlines in dark navy ink (#0B0F1A) on a fully
transparent background. The cheat-sheet card is filled solid in warm amber
(#B45309) as the single accent color, the speech bubble stays navy outline
only. Centered composition with generous empty margin, no shadows, no
gradients, no 3D, no text or letters anywhere. Square 1:1 canvas, ~512x512px.
```

### `l3` — Lección 3: elegir herramienta (caja de herramientas)

```
A hand-drawn sketch icon of a simple open toolbox seen from a slight angle,
with one wrench sticking out, drawn with loose marker-style outlines in dark
navy ink (#0B0F1A) on a fully transparent background. The inside of the
toolbox is filled solid in warm amber (#B45309) as the single accent color,
the wrench and box outline stay navy line-art. Centered composition with
generous empty margin, no shadows, no gradients, no 3D, no text or letters
anywhere. Square 1:1 canvas, ~512x512px.
```

### `hero` — Landing (portada del curso)

```
A hand-drawn sketch icon of an open book with a single lightbulb shape rising
from its pages, drawn with loose marker-style outlines in dark navy ink
(#0B0F1A) on a fully transparent background. The lightbulb is filled solid in
warm amber (#B45309) as the single accent color, the book stays navy
line-art. Centered composition with generous empty margin, no shadows, no
gradients, no 3D, no text or letters anywhere. Square 1:1 canvas, ~512x512px.
```

### `badge` — Pantalla de completado

```
A hand-drawn sketch icon of a round award ribbon/medal with a checkmark in
the center, drawn with loose marker-style outlines in dark navy ink
(#0B0F1A) on a fully transparent background. The checkmark is filled solid
in warm amber (#B45309) as the single accent color, the ribbon stays navy
line-art. Centered composition with generous empty margin, no shadows, no
gradients, no 3D, no text or letters anywhere. Square 1:1 canvas, ~512x512px.
```

## Guardado

Guardar cada imagen generada en `public/icons/<slug>.png`:

- `public/icons/l1.png`
- `public/icons/l2.png`
- `public/icons/l3.png`
- `public/icons/hero.png`
- `public/icons/badge.png`

Mientras un archivo no exista, el sitio muestra automáticamente el ícono
Lucide equivalente (ver `lib/lesson-icons.ts` / `components/hand-icon.tsx`) —
no rompe el build ni la página.
