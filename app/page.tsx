import { HeroSection } from "@/components/hero-section";
import { DemoSection } from "@/components/demo-section";
import { Syllabus } from "@/components/syllabus";
import { Testimonios } from "@/components/testimonios";
import { Automatizable } from "@/components/automatizable";
import { Faq } from "@/components/faq";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <DemoSection />
      <Syllabus />
      <Testimonios />
      <Automatizable />
      <Faq />
    </main>
  );
}
