import GithubSlugger from "github-slugger";

export type TocEntry = {
  id: string;
  title: string;
};

/**
 * Extrae los `## ` (h2) de un MDX y genera los mismos `id` que `rehype-slug`
 * le pondría a cada heading (mismo slugger ⇒ mismos ids, sin tener que
 * renderizar el MDX para construir el TOC).
 */
export function extractToc(source: string): TocEntry[] {
  const slugger = new GithubSlugger();
  const headingPattern = /^##\s+(.+)$/gm;

  return Array.from(source.matchAll(headingPattern)).map((match) => {
    const title = match[1].trim();
    return { id: slugger.slug(title), title };
  });
}
