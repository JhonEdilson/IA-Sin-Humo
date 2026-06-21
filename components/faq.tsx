import { ChevronDown } from "lucide-react";

// Acordeón nativo <details> = cero JS, accesible por defecto.
const FAQS = [
  {
    q: "¿Necesito saber de tecnología?",
    a: "No. Este curso es para dueños de negocio, no para programadores. Te explicamos todo con ejemplos de la vida real y sin palabras raras.",
  },
  {
    q: "¿Cuánto dura?",
    a: "Cada lección es corta, de 8 a 15 minutos. Puedes hacer una al día o todas de una vez. Tú decides el ritmo.",
  },
  {
    q: "¿Es gratis?",
    a: "Sí. Las lecciones base son gratis y no pedimos tarjeta. Queremos que entiendas la IA sin humo antes de gastar un peso.",
  },
  {
    q: "¿Sirve para mi tipo de negocio?",
    a: "Si tienes tareas que se repiten, clientes que atender o tiempo que se te va en cosas manuales, sí. Los ejemplos sirven para comercio, servicios y oficios.",
  },
  {
    q: "¿Qué herramientas necesito?",
    a: "Para empezar, ninguna de pago. Te mostramos qué usar y cuándo de verdad vale la pena pagar por algo.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto w-full max-w-3xl px-6 py-20 sm:py-28">
      <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
        Preguntas frecuentes
      </h2>

      <div className="mt-10 space-y-3">
        {FAQS.map((item) => (
          <details
            key={item.q}
            className="group rounded-lg border-2 border-foreground bg-card px-5 py-4 shadow-[3px_3px_0_0_rgb(var(--foreground))]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
              {item.q}
              <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
