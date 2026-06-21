import type { Element, ElementContent, Root, RootContent } from "hast";

/**
 * Rehype plugin: agrupa cada `## ` (h2) y todo el contenido que le sigue
 * (hasta el próximo h2) dentro de un `<section class="lesson-section" id="...">`.
 *
 * Debe ejecutarse DESPUÉS de `rehype-slug` (rehype-slug ya le puso el `id`
 * al h2; aquí solo lo copiamos al wrapper para que el TOC pueda apuntar a él).
 *
 * Cualquier contenido antes del primer h2 (no debería existir en nuestras
 * lecciones, pero por seguridad) se deja tal cual, fuera de cualquier sección.
 */
export function rehypeLessonSections() {
  return (tree: Root) => {
    const result: RootContent[] = [];
    let currentSection: Element | null = null;

    for (const node of tree.children) {
      if (node.type === "element" && node.tagName === "h2") {
        const id = typeof node.properties?.id === "string" ? node.properties.id : undefined;
        // Mover el id del h2 al <section> que lo envuelve (evita ids duplicados en el DOM).
        delete node.properties?.id;

        currentSection = {
          type: "element",
          tagName: "section",
          properties: { className: ["lesson-section"], id },
          children: [node],
        };
        result.push(currentSection);
      } else if (currentSection) {
        // A esta altura `node` nunca es un Doctype (solo válido en la raíz del documento).
        currentSection.children.push(node as ElementContent);
      } else {
        result.push(node);
      }
    }

    tree.children = result;
  };
}
