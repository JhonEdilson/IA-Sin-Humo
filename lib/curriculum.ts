export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Lesson = {
  slug: string;
  order: number;
  title: string;
  duration: string;
  level: string;
  summary: string;
  /** Acento Notion por lección, formato "R G B" (tinte de íconos, barra de sección, cards). */
  accent: string;
  quiz: QuizQuestion[];
};

export const QUIZ_PASS_THRESHOLD = 0.7;

export const lessons: Lesson[] = [
  {
    slug: "que-es-la-ia",
    order: 1,
    title: "Qué es (y qué NO es) la IA para tu negocio",
    duration: "8 min",
    level: "Lección 1",
    summary:
      "El mapa mental correcto para no perderte: qué hace bien la IA, dónde no confiar, y el vocabulario mínimo para entender cualquier conversación sobre el tema.",
    accent: "13 148 136", // teal
    quiz: [
      {
        id: "q1",
        question: "Tu primo te dice: \"esa empresa usa GPT-4, la otra usa Claude, esa sí es mejor\". ¿Qué deberías preguntarte primero?",
        options: [
          "Cuál modelo es más nuevo o más famoso",
          "Si el resultado final le sirve a tu negocio, sin importar qué modelo hay detrás",
          "Cuál modelo tiene más parámetros",
        ],
        correctIndex: 1,
        explanation:
          "Como con un taxi: no te importa si es un Uber, un taxi normal o una moto — te importa llegar a tu destino. El modelo es el vehículo, el resultado es el destino.",
      },
      {
        id: "q2",
        question: "Le pides a una IA el teléfono de un proveedor y te da uno que no existe, con total seguridad. ¿Cómo se llama esto?",
        options: [
          "Un error de internet",
          "Una alucinación: la IA \"inventa\" una respuesta que suena correcta pero es falsa",
          "Un virus en el modelo",
        ],
        correctIndex: 1,
        explanation:
          "La IA predice la respuesta más probable, no busca la verdad en una base de datos. Por eso siempre debes verificar datos críticos (teléfonos, precios, normas legales) antes de usarlos.",
      },
      {
        id: "q3",
        question: "¿Por qué cada mensaje que le mandas a una IA tiene un costo, aunque sea pequeño?",
        options: [
          "Porque cobra por minuto, como una llamada",
          "Porque cada palabra (token) que entra y sale se paga — mensajes largos y repetidos cuestan más",
          "Solo cuesta si subes una imagen",
        ],
        correctIndex: 1,
        explanation:
          "Token ≈ costo. Cada palabra que escribes y cada palabra que la IA responde se cobra. No es gratis \"de fondo\": entender esto te ayuda a usarla sin sorpresas en la factura.",
      },
      {
        id: "q4",
        question: "Una herramienta de IA promete \"automatizar todo tu negocio\". ¿Cuál es la forma correcta de evaluarla?",
        options: [
          "Pensarla como una medicina: ¿qué dolor específico alivia, y de verdad lo alivia?",
          "Comprarla porque suena impresionante en el anuncio",
          "Evitarla porque toda la IA es exagerada",
        ],
        correctIndex: 0,
        explanation:
          "La pastilla es la herramienta, el alivio es el resultado. Si no puedes nombrar el dolor exacto que resuelve (tiempo, errores, respuesta lenta), probablemente no la necesitas todavía.",
      },
    ],
  },
  {
    slug: "como-hablarle-a-la-ia",
    order: 2,
    title: "Cómo hablarle a la IA: el framework que el 80% no usa",
    duration: "10 min",
    level: "Lección 2",
    summary:
      "El framework Rol + Contexto + Tarea + Formato (RCTF), por qué \"el contexto es el rey\", y ejemplos de prompts malos vs. buenos para tu negocio.",
    accent: "124 58 237", // violeta
    quiz: [
      {
        id: "q1",
        question: "¿Qué significa la R en el framework RCTF?",
        options: ["Resultado", "Rol", "Rapidez"],
        correctIndex: 1,
        explanation:
          "Rol: decirle a la IA QUIÉN debe ser (\"actúa como un asesor de servicio al cliente de una clínica dental\") cambia por completo el tono y la calidad de la respuesta.",
      },
      {
        id: "q2",
        question: "\"Escríbeme un mensaje para un cliente\" vs. \"Escríbeme un mensaje para Don Carlos, que canceló su cita de hoy por lluvia y quiere reprogramar para el sábado\". ¿Cuál es la diferencia clave?",
        options: [
          "La segunda es más larga, nada más",
          "La segunda le da Contexto real del negocio — sin eso, la IA solo puede adivinar",
          "Ninguna, la IA responde igual en ambos casos",
        ],
        correctIndex: 1,
        explanation:
          "Contexto is king. Sin contexto, la IA \"estudia para el examen a ciegas\". Con contexto, tiene el acordeón con los datos reales de tu negocio — la respuesta es específica, no genérica.",
      },
      {
        id: "q3",
        question: "En el framework RCTF, ¿qué resuelve la F (Formato)?",
        options: [
          "Qué tan formal debe sonar el mensaje",
          "En qué estructura quieres la respuesta (lista, tabla, mensaje de WhatsApp, correo, etc.)",
          "El idioma de la respuesta",
        ],
        correctIndex: 1,
        explanation:
          "Si no especificas el formato, la IA elige uno genérico (casi siempre un párrafo largo). Pedir \"en 3 viñetas\" o \"como mensaje corto de WhatsApp\" te ahorra el trabajo de reformatear después.",
      },
      {
        id: "q4",
        question: "Le das a la IA el menú de precios de tu negocio y le pides que responda preguntas de clientes con esos precios. ¿Qué parte del framework estás usando principalmente?",
        options: ["Tarea", "Contexto", "Rol"],
        correctIndex: 1,
        explanation:
          "Estás dándole el \"acordeón\": información real de tu negocio para que no tenga que adivinar (o alucinar) los precios. Es la diferencia entre una respuesta genérica y una que de verdad sirve.",
      },
    ],
  },
  {
    slug: "que-herramienta-usar",
    order: 3,
    title: "Qué herramienta para qué tarea (y cuál NO usar)",
    duration: "9 min",
    level: "Lección 3",
    summary:
      "Un mapa de decisión simple por proceso de PYME (atención al cliente, contenido, tareas repetitivas), cuándo NO usar IA, y la Pregunta de Oro para encontrar tu próximo paso.",
    accent: "180 83 9", // ámbar (marca)
    quiz: [
      {
        id: "q1",
        question: "Imagina tu negocio como una tubería con un atasco cerca del inicio. ¿Qué pasa si metes más agua (más marketing, más anuncios) sin destapar el atasco?",
        options: [
          "El negocio crece proporcionalmente",
          "El agua se desborda antes del atasco — el problema empeora, no se resuelve",
          "No pasa nada, el atasco se destapa solo con presión",
        ],
        correctIndex: 1,
        explanation:
          "Si tu cuello de botella es, por ejemplo, que nadie responde los mensajes de WhatsApp a tiempo, conseguir más clientes con publicidad solo genera más mensajes sin responder. Primero destapa el atasco.",
      },
      {
        id: "q2",
        question: "¿Cuál de estas es una buena señal de que SÍ vale la pena automatizar una tarea con IA?",
        options: [
          "Es una tarea que haces una sola vez al año",
          "Es repetitiva, consume horas cada semana, y las reglas para hacerla son claras",
          "Es una tarea creativa que disfrutas hacer tú mismo",
        ],
        correctIndex: 1,
        explanation:
          "Repetición + volumen + reglas claras = candidato ideal. Tareas únicas, ambiguas o que dependen de tu juicio personal casi nunca valen la pena automatizar primero.",
      },
      {
        id: "q3",
        question: "Un cliente te pide subir los datos personales (cédula, historial médico) de tus clientes a una herramienta de IA gratuita para \"ordenarlos mejor\". ¿Cuál es la respuesta correcta?",
        options: [
          "Hacerlo, total es solo para ordenar datos",
          "Frenar: verificar primero qué pasa con esos datos, dónde se guardan y si la herramienta cumple con privacidad antes de subir nada sensible",
          "Subir solo la mitad de los datos para \"reducir el riesgo\"",
        ],
        correctIndex: 1,
        explanation:
          "Cuándo NO usar IA: cuando involucra datos sensibles de clientes y no sabes (o la herramienta no garantiza) cómo se almacenan y usan esos datos. Primero privacidad, después conveniencia.",
      },
      {
        id: "q4",
        question: "La \"Pregunta de Oro\" de este curso es: \"Si mañana llegaran 500 clientes nuevos, ¿qué sería lo primero que se rompería?\". ¿Para qué sirve hacerte esta pregunta?",
        options: [
          "Para asustarte y no hacer nada",
          "Para encontrar, de forma honesta, dónde está tu cuello de botella real — ese es tu punto de partida",
          "Para calcular cuántos empleados nuevos contratar",
        ],
        correctIndex: 1,
        explanation:
          "La pregunta te obliga a autodiagnosticarte sin tecnicismos. Lo que se rompería primero (¿el WhatsApp? ¿la agenda? ¿la facturación?) es exactamente el proceso que más impacto tendría si lo mejoras primero.",
      },
    ],
  },
  {
    slug: "automatizacion-vs-agente",
    order: 4,
    title: "Automatización vs. Agente de IA: ¿qué necesitas de verdad?",
    duration: "9 min",
    level: "Lección 4",
    summary:
      "La diferencia que más confunde, sin tecnicismos: automatización (sigue una receta) vs. agente (le pides el resultado y resuelve el cómo), y cuál necesita tu negocio primero.",
    accent: "37 99 235", // azul
    quiz: [
      {
        id: "q1",
        question: "Le dices a un mesero \"quiero un buen plato de pasta\" y en la cocina deciden la salsa, el punto y el emplatado. ¿A qué se parece eso?",
        options: [
          "A una automatización: sigue una receta fija paso a paso",
          "A un agente de IA: le das el resultado que quieres y el restaurante resuelve el cómo",
          "A un buscador de internet",
        ],
        correctIndex: 1,
        explanation:
          "Tú das el objetivo (el plato que quieres), no la receta; el restaurante resuelve el cómo. Una automatización sería seguir una receta exacta paso a paso: si te saltas un paso, se rompe.",
      },
      {
        id: "q2",
        question: "Tienes una automatización que pasa cada pedido de un formulario a tu Excel. Un día cambias el formulario. ¿Qué pasa?",
        options: [
          "Se adapta sola al cambio, como una persona",
          "Probablemente se rompe: la automatización es obediente, hace exactamente lo que se programó",
          "Aprende el nuevo formato y mejora",
        ],
        correctIndex: 1,
        explanation:
          "La automatización es obediente, no adaptativa: sigue el guión al pie de la letra. Si cambian las reglas, hay que ajustarla. Esa rigidez es también su ventaja: es predecible.",
      },
      {
        id: "q3",
        question: "Eres un dueño de PYME y nunca has automatizado nada. ¿Por dónde conviene empezar?",
        options: [
          "Por un agente autónomo que maneje todo el negocio solo",
          "Por una automatización simple y predecible de una tarea repetitiva clara",
          "Por lo más nuevo y avanzado que salga este mes",
        ],
        correctIndex: 1,
        explanation:
          "Primero lo predecible. Una automatización simple de una tarea repetitiva da resultados rápidos y de bajo riesgo. Los agentes (más potentes, pero menos predecibles) tienen sentido después.",
      },
      {
        id: "q4",
        question: "Quieres responder automáticamente las mismas 5 preguntas frecuentes en WhatsApp (horario, precios, ubicación). ¿Qué encaja mejor?",
        options: [
          "Una automatización: las preguntas y respuestas son fijas y con reglas claras",
          "Un agente autónomo, porque suena más moderno",
          "Nada, eso no se puede automatizar",
        ],
        correctIndex: 0,
        explanation:
          "Reglas claras + respuestas fijas = trabajo ideal para una automatización simple. No necesitas un agente para algo tan predecible — sería matar una mosca a cañonazos.",
      },
    ],
  },
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getLessonByOrder(order: number): Lesson | undefined {
  return lessons.find((lesson) => lesson.order === order);
}

export function getNextLesson(slug: string): Lesson | undefined {
  const current = getLessonBySlug(slug);
  if (!current) return undefined;
  return getLessonByOrder(current.order + 1);
}

export function getPreviousLesson(slug: string): Lesson | undefined {
  const current = getLessonBySlug(slug);
  if (!current || current.order === 1) return undefined;
  return getLessonByOrder(current.order - 1);
}
