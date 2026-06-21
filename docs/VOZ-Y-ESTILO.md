# VOZ Y ESTILO — lecciones ia-sin-humo

> Guía operativa para escribir lecciones. Derivada de la L1 que Jhon editó a mano (2026-06-16).
> Cada lección nueva (L2, L3, L4…) debe sonar como esa L1. Úsala como checklist al redactar.

## Quién lee (recordatorio)

Dueño de PYME no técnico, abrumado por términos, escéptico del hype. No construye — decide.
Ver `PROYECTO.md` para objetivo (autoridad) y audiencia.

## Reglas de voz (sacadas de las ediciones de Jhon)

1. **Imperativo, orientado a acción.** Háblale directo al lector y dile qué hacer:
   "revisa las bases primero", "haz el cálculo", "siempre verifica". No describas desde afuera.
2. **Ritmo con comas sobre puntos cortos.** Jhon une frases: *"La probaste, sonó increíble en la
   demo, pero ahora no sabes:"*. Fluye, no entrecortes.
3. **Headings en forma de pregunta** cuando aplique: *"¿Por qué inventa?"*, *"¿Y no me va a reemplazar?"*.
4. **Micro-ejemplos concretos dentro de las definiciones.** No definas en abstracto:
   *"Prompt: lo que tú le escribes — 'Hazme una presentación del sistema solar'."*
5. **ROI / plata presente desde temprano.** El dueño piensa en retorno; menciónalo sin esperar a la última lección.
6. **Cierres punchy, con filo permitido.** *"No te va a reemplazar la IA, te reemplazará quien sepa usarla."*
   Jhon prefiere el remate directo sobre el suave.
7. **Sin corporatismos** ("sinergia", "potenciar", "robusto"). Sin jerga de builder (JSON, API, webhook).
8. **Números en COP = ejemplos ilustrativos**, etiquetados como tales ("cámbialos por los tuyos").
9. **Fraseo literal sobre poético.** Jhon prefiere "se crea/se genera" sobre "nace", "la información
   que usa la IA" sobre "con qué lo pides", "bastante" sobre "en serio". Claridad > frase bonita.
10. **Ejemplos de prompt: cada parte en su propia línea etiquetada** (Rol: / Contexto: / Tarea: / Formato:),
    no parentéticos inline. Más fácil de leer para un no técnico.
11. **Comas sobre em-dash.** Jhon reemplaza casi todos los `—` por comas. Default: coma. Reserva el
    em-dash para cuando de verdad haga falta un corte fuerte.
12. **Modismos locales bienvenidos.** Color colombiano/paisa suma cercanía: *"eso con qué se come",
    como dirían los paisas*. Úsalos con naturalidad, sin forzar.
13. **Headings descriptivos OK.** Jhon expande títulos para que digan el contenido:
    *"Automatización = obediente, repetitivo y predecible"*. El heading puede adelantar la idea.

## Estructura de lección

- Secciones con `## ` (cada una se envuelve en `.lesson-section` con su barra de acento; el TOC se arma solo).
- Abrir con una escena cotidiana del dueño (el "lunes 7am"), no con teoría.
- Cerrar con un remate memorable + gancho a la siguiente lección.
- Glosario corto al final solo de los términos que SÍ importan (no inflar — rompe el Pareto).

## Recursos recurrentes (familia de metáforas — reutilizar para coherencia)

- **Taxi** — da igual el motor (modelo), importa llegar (resultado).
- **Pastilla** — ¿qué dolor específico alivia esta herramienta?
- **Tubería / atasco** — destapa el cuello de botella antes de meter más volumen.
- **Chofer contratado / chef vs. mesero** (L4) — automatización obediente vs. agente adaptativo.
- **Autocompletar con esteroides** — la IA predice la siguiente palabra, no "sabe".

## Ejemplos visuales (marcar, no generar aún)

En el spot concreto, dejar un comentario MDX (invisible al render):
`{/* VISUAL: <descripción del ejemplo> | tipo: estático|animado */}`
- `estático` → Gemini (default). `animado` → HyperFrames (solo si el movimiento ES la explicación).
- Se generan en lote en la fase visual, con el estilo ya fijado. Ver `reference_hyperframes_plugin` en memoria.

## Al promover draft → lección

- Corregir typos introducidos en edición, **sin tocar la voz de Jhon**.
- Mantener el quiz sincronizado en `lib/curriculum.ts`.
