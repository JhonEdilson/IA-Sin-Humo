import { HeroSection } from "@/components/hero-section";
import { DemoSection } from "@/components/demo-section";
import { Syllabus } from "@/components/syllabus";
import { Testimonios } from "@/components/testimonios";
import { Automatizable } from "@/components/automatizable";
import { Faq } from "@/components/faq";
import { SubscribeBox } from "@/components/subscribe-box";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <DemoSection />
      <Syllabus />
      <Testimonios />
      <Automatizable />
      <section className="mx-auto w-full max-w-2xl px-6 py-12">
        <SubscribeBox />
      </section>
      <Faq />
    </main>
  );
}
