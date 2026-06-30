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
          "Cuál de los dos modelos es más nuevo o suena más famoso en las noticias",
          "Si el resultado final le sirve a tu negocio, sin importar qué modelo hay detrás",
          "Cuál modelo es más grande o potente por dentro, en datos técnicos",
        ],
        correctIndex: 1,
        explanation:
          "Como con un taxi: no te importa si es un Uber, un taxi normal o una moto. Te importa llegar a tu destino. El modelo es el vehículo, el resultado es el destino.",
      },
      {
        id: "q2",
        question: "Le pides a una IA el teléfono de un proveedor y te da uno que no existe, con total seguridad. ¿Cómo se llama esto?",
        options: [
          "Una falla de conexión: la IA se desconectó de internet por un momento",
          "Una alucinación: la IA \"inventa\" una respuesta que suena correcta pero es falsa",
          "Un virus que dañó los datos guardados dentro de la herramienta",
        ],
        correctIndex: 1,
        explanation:
          "La IA predice la respuesta más probable, no busca la verdad en una base de datos. Por eso siempre debes verificar datos críticos (teléfonos, precios, normas legales) antes de usarlos.",
      },
      {
        id: "q3",
        question: "¿Por qué cada mensaje que le mandas a una IA tiene un costo, aunque sea pequeño?",
        options: [
          "Porque cobra por el tiempo que la tienes abierta, como una llamada por minuto",
          "Porque cada palabra (token) que entra y sale se paga. Mensajes largos y repetidos cuestan más",
          "Porque cobra una tarifa fija cada día, sin importar cuánto la uses",
        ],
        correctIndex: 1,
        explanation:
          "Token ≈ costo. Cada palabra que escribes y cada palabra que la IA responde se cobra. No es gratis \"de fondo\": entender esto te ayuda a usarla sin sorpresas en la factura.",
      },
      {
        id: "q4",
        question: "Una herramienta de IA promete \"automatizar todo tu negocio\". ¿Cuál es la forma correcta de evaluarla?",
        options: [
          "Pensarla como una medicina: ¿qué dolor concreto de tu negocio alivia, y de verdad lo alivia?",
          "Confiar en la demo: si se ve impresionante en el anuncio, seguro sirve para lo tuyo",
          "Descartarla de entrada: toda la IA que promete mucho es pura exageración",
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
          "La segunda solo es más larga; el resultado de la IA sería casi el mismo",
          "La segunda le da Contexto real del negocio. Sin eso, la IA solo puede adivinar",
          "La primera es mejor: entre más corta la instrucción, más clara para la IA",
        ],
        correctIndex: 1,
        explanation:
          "Contexto is king. Sin contexto, la IA \"estudia para el examen a ciegas\". Con contexto, tiene el acordeón con los datos reales de tu negocio. La respuesta es específica, no genérica.",
      },
      {
        id: "q3",
        question: "En el framework RCTF, ¿qué resuelve la F (Formato)?",
        options: [
          "Qué tan formal o serio debe sonar el tono del mensaje al cliente",
          "En qué estructura quieres la respuesta (lista, tabla, mensaje de WhatsApp, correo, etc.)",
          "En qué idioma debe responder la IA según el cliente que te escribe",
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
          "El negocio crece parejo: más agua siempre significa más resultados",
          "El agua se desborda antes del atasco. El problema empeora, no se resuelve",
          "La presión extra termina destapando el atasco solo, sin que hagas nada",
        ],
        correctIndex: 1,
        explanation:
          "Si tu cuello de botella es, por ejemplo, que nadie responde los mensajes de WhatsApp a tiempo, conseguir más clientes con publicidad solo genera más mensajes sin responder. Primero destapa el atasco.",
      },
      {
        id: "q2",
        question: "¿Cuál de estas es una buena señal de que SÍ vale la pena automatizar una tarea con IA?",
        options: [
          "Es una tarea puntual que haces una sola vez al año, aunque te tome un día",
          "Es repetitiva, consume horas cada semana, y las reglas para hacerla son claras",
          "Es una tarea creativa que disfrutas y prefieres seguir haciendo tú mismo",
        ],
        correctIndex: 1,
        explanation:
          "Repetición + volumen + reglas claras = candidato ideal. Tareas únicas, ambiguas o que dependen de tu juicio personal casi nunca valen la pena automatizar primero.",
      },
      {
        id: "q3",
        question: "Un cliente te pide subir los datos personales (cédula, historial médico) de tus clientes a una herramienta de IA gratuita para \"ordenarlos mejor\". ¿Cuál es la respuesta correcta?",
        options: [
          "Hacerlo sin más: total, es solo para ordenar los datos, no para publicarlos",
          "Frenar: verificar primero dónde se guardan esos datos y si la herramienta cumple con privacidad antes de subir nada sensible",
          "Subir solo la mitad de los datos sensibles para \"reducir el riesgo\" a la mitad",
        ],
        correctIndex: 1,
        explanation:
          "Cuándo NO usar IA: cuando involucra datos sensibles de clientes y no sabes (o la herramienta no garantiza) cómo se almacenan y usan esos datos. Primero privacidad, después conveniencia.",
      },
      {
        id: "q4",
        question: "La \"Pregunta de Oro\" de este curso es: \"Si mañana llegaran 500 clientes nuevos, ¿qué sería lo primero que se rompería?\". ¿Para qué sirve hacerte esta pregunta?",
        options: [
          "Para asustarte con un escenario extremo y que prefieras no cambiar nada",
          "Para encontrar, de forma honesta, dónde está tu cuello de botella real. Ese es tu punto de partida",
          "Para calcular cuántos empleados nuevos tendrías que contratar este año",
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
          "A una automatización: la cocina sigue una receta fija, paso por paso, sin decidir nada",
          "A un agente de IA: le das el resultado que quieres y el restaurante resuelve el cómo",
          "A un buscador: la cocina solo te muestra recetas que ya existen para que elijas",
        ],
        correctIndex: 1,
        explanation:
          "Tú das el objetivo (el plato que quieres), no la receta; el restaurante resuelve el cómo. Una automatización sería seguir una receta exacta paso a paso: si te saltas un paso, se rompe.",
      },
      {
        id: "q2",
        question: "Tienes una automatización que pasa cada pedido de un formulario a tu Excel. Un día cambias el formulario. ¿Qué pasa?",
        options: [
          "Se adapta sola al cambio, igual que lo haría una persona atenta",
          "Probablemente se rompe: la automatización es obediente, hace exactamente lo que se programó",
          "Detecta el nuevo formato, aprende de él y mejora con el tiempo",
        ],
        correctIndex: 1,
        explanation:
          "La automatización es obediente, no adaptativa: sigue el guión al pie de la letra. Si cambian las reglas, hay que ajustarla. Esa rigidez es también su ventaja: es predecible.",
      },
      {
        id: "q3",
        question: "Eres un dueño de PYME y nunca has automatizado nada. ¿Por dónde conviene empezar?",
        options: [
          "Por un agente autónomo que maneje todo el negocio por su cuenta",
          "Por una automatización simple y predecible de una tarea repetitiva clara",
          "Por lo más nuevo y avanzado que haya salido este mes en el mercado",
        ],
        correctIndex: 1,
        explanation:
          "Primero lo predecible. Una automatización simple de una tarea repetitiva da resultados rápidos y de bajo riesgo. Los agentes (más potentes, pero menos predecibles) tienen sentido después.",
      },
      {
        id: "q4",
        question: "Quieres responder automáticamente las mismas 5 preguntas frecuentes en WhatsApp (horario, precios, ubicación). ¿Qué encaja mejor?",
        options: [
          "Una automatización: las preguntas y respuestas son fijas, con reglas claras",
          "Un agente autónomo, porque suena más moderno y avanzado para el cliente",
          "Nada de IA: ese tipo de tarea repetitiva no se puede automatizar todavía",
        ],
        correctIndex: 0,
        explanation:
          "Reglas claras + respuestas fijas = trabajo ideal para una automatización simple. No necesitas un agente para algo tan predecible. Sería matar una mosca a cañonazos.",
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
