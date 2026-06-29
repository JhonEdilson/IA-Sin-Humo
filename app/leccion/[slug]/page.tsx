import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import { getLessonBySlug, lessons } from "@/lib/curriculum";
import { LessonGate } from "@/components/lesson-gate";
import { rehypeLessonSections } from "@/lib/rehype-lesson-sections";
import { extractToc } from "@/lib/toc";
import { ChefMesero } from "@/components/lesson-visuals/chef-mesero";
import { TuberiaFlow } from "@/components/lesson-visuals/tuberia-flow";
import { AutocompletePrediccion } from "@/components/lesson-visuals/autocomplete-prediccion";
import { TokensCosto } from "@/components/lesson-visuals/tokens-costo";
import { FrameworkRctf } from "@/components/lesson-visuals/framework-rctf";
import { ChecklistAutomatizar } from "@/components/lesson-visuals/checklist-automatizar";
import { ContextoAcordeon } from "@/components/lesson-visuals/contexto-acordeon";
import { Checkpoint } from "@/components/lesson-visuals/checkpoint";

// Componentes visuales disponibles dentro del MDX de las lecciones (islas cliente).
const mdxComponents = {
  ChefMesero,
  TuberiaFlow,
  AutocompletePrediccion,
  TokensCosto,
  FrameworkRctf,
  ChecklistAutomatizar,
  ContextoAcordeon,
  Checkpoint,
};

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export default async function LeccionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) notFound();

  const filePath = path.join(process.cwd(), "content", "lessons", `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  const toc = extractToc(source);

  return (
    <LessonGate lesson={lesson} toc={toc}>
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{ mdxOptions: { rehypePlugins: [rehypeSlug, rehypeLessonSections] } }}
      />
    </LessonGate>
  );
}
