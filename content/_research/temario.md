# Temario Pareto — ia-sin-humo

**Fecha:** 2026-06-16 · **Gate:** Jhon aprueba este temario ANTES de escribir contenido.

Construido cruzando tres fuentes:
- `nate-herk-pedagogia.md` — cómo enseña (metáforas, framing) → traducido a nivel dueño no técnico.
- `audiencia.md` — qué confunde y dónde se pierde la gente real (con fuentes).
- Contenido existente (`content/lessons/*.mdx`) — qué ya está bien y solo se refuerza.

## Principio rector

**Pareto 80/20:** cada lección entrega el 20% que da el 80% del entendimiento. Criterio de
inclusión de un término/tema: solo entra si un *dueño que decide* (no construye) lo necesita
para tomar una mejor decisión. Lo de builder (JSON, API, webhook, RAG técnico, multi-agente)
queda fuera (track futuro).

## Regla de números (anti-humo)

- Citar como **hecho** solo números de fuentes fuertes (El Tiempo, KPMG, MinTIC, DANE, ACOPI).
- Números de blogs SaaS ("95% fracasa", "44% talento") → usar como **tendencia** ("la mayoría…"), nunca como dato duro.
- Cifras en COP del curso (ej. "$240.000/mes") son **ejemplos ilustrativos**, etiquetados como tales.

---

## LECCIONES A ACTUALIZAR (las 3 actuales)

### L1 — Qué es (y qué NO es) la IA  ·  acento teal
**Objetivo (lo que se lleva el dueño):** un mapa mental para no perderse y un vocabulario mínimo;
saber dónde confiar y dónde no.

**Ya está bien (solo reforzar):** analogías taxi (da igual el motor, importa llegar) y pastilla
(¿qué dolor alivia?); la cuenta del costo de "explorar sin mapa"; el mini-glosario.

**Agregar / actualizar:**
- **LLM = autocompletar con esteroides / "predictor de la siguiente palabra"** (Nate). Explica el
  *mecanismo* detrás de la alucinación: no "sabe", *predice* lo más probable. Refuerza por qué inventa.
- **Reencuadrar alucinación.** El research confirma que la gente la entiende como "la IA se vuelve
  loca" o "¿me va a mentir?". Aclarar: no es locura, es un *riesgo de precisión* — suena seguro pero
  puede estar mal; por eso se verifica lo crítico. (Fuentes: Koder.ai, MTP, NetMentor.)
- **Mito de la "varita mágica"** (malentendido #1 en el research): la IA no arregla procesos
  desordenados ni funciona sola; potencia lo que ya está definido. (Fuentes: Revolucia, BlackHold, ISIE.)
- **Toque ligero "¿me reemplaza?"** (44% lo teme): reencuadre empoderar > reemplazar. Un párrafo, no más.

**Glosario final:** modelo · prompt · alucinación · token ≈ costo · contexto. (Token se mantiene con
el ángulo costo/factura — es más útil para un dueño que la definición técnica.)

**Quiz:** los 4 actuales siguen válidos; revisar el de "token" para alinearlo con el reencuadre.

---

### L2 — Cómo hablarle a la IA (framework RCTF)  ·  acento violeta
**Objetivo:** que el dueño escriba instrucciones que den respuestas útiles, no genéricas.

**Ya está bien (sorprendentemente validado):** la metáfora "estudiar a ciegas vs. el acordeón con
los datos reales" coincide casi exacto con la de Nate (prompt = estudiar la noche antes; contexto =
acordeón en el examen). No reescribir — reforzar.

**Agregar / actualizar:**
- **Metáfora del "conductor en prácticas"** (Nate) para prompting: hay que guiarlo, corregirlo,
  estar atento. Conecta con el "chofer contratado" del agente que aparece en L4.
- Separar más claro **prompt (la instrucción)** vs. **contexto (los datos de tu negocio)** — el
  research muestra que se confunden.
- Ejemplos malos→buenos adicionales con casos PYME colombianos (WhatsApp, cita reprogramada).

**Quiz:** los 4 actuales siguen válidos.

---

### L3 — Qué herramienta/modelo para qué tarea  ·  acento ámbar
**Objetivo:** que el dueño encuentre SU próximo paso: qué automatizar primero y qué NO tocar.

**Ya está bien:** metáfora de la tubería (destapar el atasco antes de meter más agua), la "Pregunta
de Oro" ("si llegaran 500 clientes nuevos, ¿qué se rompe primero?"), y el freno por datos sensibles.

**Agregar / actualizar:**
- **Filtro de 4 pilares de Nate** (mejora el criterio actual): ¿la tarea es Repetitiva · consume
  Tiempo · Propensa a errores · Escalable? Si no cumple ≥2, no la automatices todavía.
- **"Fase de papel"** (Nate): si no puedes explicar el proceso en papel, no lo puedes automatizar.
- **"Qué modelo elegir" (lo que pediste), nivel dueño:** no te cases con una marca; elige por
  resultado/tarea, no por hype. ChatGPT / Claude / Gemini como "marcas de taxi" — todas te llevan;
  prueba con tu tarea real. Mantener corto y sin tablas técnicas.

**Quiz:** los 4 actuales siguen válidos; el de "automatizar sí/no" se actualiza al filtro de 4 pilares.

---

## LECCIONES NUEVAS (recomendadas — decisión en el gate)

### L4 — Automatización vs. Agente de IA: ¿qué es cada cosa y cuál necesitas?  ·  RECOMENDADA (alta)
**Por qué:** confusión #1 del research ("¿es lo mismo?", "¿cuál uso?") + tu propio dolor + Nate tiene
una explicación lista para usar. Hoy el curso NO cubre esto. Llena un vacío real.
**Objetivo:** distinguir las dos cosas sin tecnicismos y saber cuál pide tu problema.
**Columna vertebral:** metáfora **Chef/receta vs. Mesero** de Nate — automatización = seguir una
receta paso a paso (si te saltas un paso, se rompe); agente = le dices al mesero "quiero un buen
plato de pasta" y él resuelve el cómo. Automatización = obediente; agente = adaptativo. Conecta con taxi (L1)
y chofer contratado (L2). Cierra con: la mayoría de PYMES necesita automatización simple primero, no
un agente — empezar por lo predecible. (Fuentes: Nate; Drew blog para validación del término.)

### L5 — ¿Cuánto cuesta de verdad y en cuánto tiempo lo recuperas?  ·  DIFERIDA a próxima vuelta
**Por qué:** "¿cuánto cuesta?" y "¿en cuánto veo resultados?" son las preguntas más repetidas del
research, y el curso hoy las ignora. Es la lección más anti-hype posible y la que más confianza genera.
**Objetivo:** expectativas honestas: el costo real no es solo los $20/mes de una suscripción; hay
montaje, integración y mantenimiento. Y el ROI casi nunca es en días — pensar en semanas/meses.
**Formato (decidido):** lección educativa **+ CTA** ("si quieres el número real de TU proceso,
analicémoslo juntos") **+ calculadora de ROI** interactiva.
**Calculadora ROI — factibilidad (validada):** trivial y sin backend. Componente cliente con inputs
(horas/semana del proceso · costo por hora o de la persona en COP · % automatizable · costo estimado
de la solución) → outputs (ahorro mensual, payback en meses, ROI %). Es solo una fórmula + estado de
React. Se construye en la vuelta de L5.
**Riesgo a cuidar:** que la lección no se vuelva pitch; educa expectativas, el CTA va al final.
(Fuentes: Finom, DonWeb para rangos de precio; etiquetar como ejemplos.)

> **El "mapa: por dónde empezar"** que mencionaste NO se hace lección aparte: se reparte entre L1
> (el framing del mapa) y L3 (el autodiagnóstico con la Pregunta de Oro). Evita una lección redundante.

---

## Decisiones (gate — CERRADO 2026-06-16)

- **Alcance de esta vuelta: actualizar L1, L2, L3 + crear L4.** ✅
- **L5 (costo/ROI) + calculadora ROI: diferida** a la próxima vuelta, como lección educativa con CTA. ✅
- Producción en `_drafts/`, un draft a la vez, con gate de revisión de Jhon antes de promover a `content/lessons/`.

## Fuera de alcance (registrado)

Track builder (JSON, API, webhook, RAG técnico, multi-agente) · expansión a 6-8/10+ lecciones ·
tablas comparativas técnicas de modelos.
