import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechMarquee />
      <Services />
      <Portfolio />
    </main>
  );
}