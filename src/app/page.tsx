import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";
import WhyDevCore from "@/components/home/WhyDevCore";
import DevelopmentProcess from "@/components/home/DevelopmentProcess";
import Industries from "@/components/home/Industries";
import Technology from "@/components/home/Technology";
import ProjectConsultation from "@/components/home/ProjectConsultation";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechMarquee />
      <Services />
      <Portfolio />
      <WhyDevCore />
      <DevelopmentProcess />
      <Industries />
      <Technology />
      <ProjectConsultation />
    </main>
  );
}