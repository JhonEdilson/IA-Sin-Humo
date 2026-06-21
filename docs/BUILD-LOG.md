# BUILD-LOG — ia-sin-humo

Journal append-only del proceso de construcción. Una entrada por sesión.
Qué se hizo · qué funcionó · qué NO y por qué · decisiones.
Marca con `#post` los momentos que sirven para LinkedIn / caso de uso.

---

## 2026-06-16 — Definición de rumbo + scaffolding (Fase 0)

**Qué se hizo**
- Auditoría del estado actual: el sitio ya funciona (3 lecciones MDX, quiz, email gate + quiz en Supabase, acento por lección, lector con TOC/progreso). Lo que faltaba era estrategia de contenido, identidad visual y research — no código.
- Definido el rumbo con Jhon (ver `PROYECTO.md`): objetivo = **autoridad/marca personal** con pedagogía Pareto 80/20; audiencia = dueños PYME no técnicos; flujo = contenido primero con gate de revisión, página después.
- Scaffolding: `content/_research/`, `content/_drafts/`, `docs/PROYECTO.md`, este log.

**Decisiones**
- **Contenido vive en MDX en el repo, no en Drive/Notion/CMS.** Razón: el texto pesa KB, no GB; la preocupación de disco C: era un malentendido (lo que pesa es `node_modules`, ya presente). Git da versionado e historial gratis. `#post` — buen ejemplo de "elegir lo aburrido que ya funciona".
- **Gate draft→sitio = carpeta `_drafts/` no importada por el sitio.** Evita un CMS entero para lograr revisión antes de publicar.
- **Nate Herk = referencia de pedagogía, no fuente de contenido técnico.** Su audiencia son builders; la nuestra, dueños no técnicos. Se extrae *cómo explica*, no *qué términos* usa.
- **Track builder (JSON/API/webhook/RAG técnico) queda fuera de alcance**, registrado como módulo futuro. Nace del propio camino de Jhon, pero abruma a la audiencia objetivo.

**Qué NO se hizo (y por qué)**
- No se tocó contenido ni visual todavía: el plan exige definir temario (con fuentes) antes de escribir, y contenido aprobado antes de visual.

**Insight de la sesión** `#post`
- El dolor raíz que validó el temario salió de la propia historia de Jhon: "demasiados términos + 'la IA sirve para todo' = no sé dónde usarla, sin un mapa de qué aprender primero." El curso ES ese mapa.

**Siguiente**
- Fase 1: research de audiencia + extracción de pedagogía Nate Herk → `temario.md`. Gate: Jhon aprueba el temario antes de escribir.

---

## 2026-06-16 (tarde) — Research, temario y producción de las 4 lecciones (Fase 1 + Fase 2)

**Qué se hizo**
- **Fase 1 cerrada:** `audiencia.md` (research web con fuentes, vía Haiku), `nate-herk-pedagogia.md` (extracción NotebookLM con candado anti-alucinación), `temario.md` aprobado. Alcance: actualizar L1/L2/L3 + crear L4.
- **Fase 2 — 4 lecciones en producción** (`content/lessons/`), build verde (12 páginas estáticas, L4 como ruta SSG nueva):
  - L1 — agregado "predictor de la siguiente palabra", reencuadre de alucinación (riesgo de precisión, no "locura"), mito de la varita mágica, "¿me reemplaza?".
  - L2 — metáfora del "conductor en prácticas", separación explícita prompt vs. contexto.
  - L3 — 4 pilares de automatización + "prueba del papel" + "¿ChatGPT/Claude/Gemini? no te cases con una marca".
  - L4 (nueva) — Automatización vs. Agente (chef/mesero), + 4 preguntas de quiz en `curriculum.ts` (acento azul).
- **`docs/VOZ-Y-ESTILO.md`** creada y refinada en 3 vueltas a partir de las ediciones manuales de Jhon (ver "qué funcionó").
- Marcadores `{/* VISUAL */}` en los spots concretos (trabalenguas, token, examen/acordeón, R·C·T·F, tubería, 4 pilares, chef/mesero) para generar en lote en la fase visual.

**Qué funcionó** `#post`
- **Calibrar con una lección, replicar con el resto.** Escribir L1, dejar que Jhon la editara, y extraer su voz a una guía operativa hizo que L2/L3/L4 salieran ya en su tono. Cada ronda de edición afinó la guía (comas sobre em-dash, modismos paisas, fraseo literal, headings descriptivos).
- **El research validó más de lo que cambió.** La metáfora del acordeón de L2 ya coincidía con Nate; el mayor valor del research fue decir qué NO tocar.

**Qué NO funcionó / a vigilar**
- NotebookLM y el research de blogs traen stats de fiabilidad mixta. Política aplicada: ideas sólidas, números duros solo de fuentes fuertes, COP siempre etiquetado como ilustrativo.
- Micro-inconsistencia mesero/chef entre prosa y quiz (detectada y alineada antes de publicar).

**Decisiones**
- **L5 (costo/ROI) + calculadora de ROI → diferidas** a próxima vuelta. La calculadora es factible sin backend (componente cliente, fórmula).
- **HyperFrames = animaciones, Gemini = estáticos.** Guardado en memoria `reference_hyperframes_plugin`.

**Siguiente**
- Fase 3 (visual): lock de referencias (regla §10) → página de guía visual única → generar en lote los ejemplos visuales marcados (Gemini estáticos + 1-2 HyperFrames animados) → aplicar al landing y al lector.
