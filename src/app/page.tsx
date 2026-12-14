import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";
import WhyDevCore from "@/components/home/WhyDevCore";
import DevelopmentProcess from "@/components/home/DevelopmentProcess";
import Industries from "@/components/home/Industries";
import Technology from "@/components/home/Technology";
import ProjectConsultation from "@/components/home/ProjectConsultation";
import { createSEO } from "@/lib/seo";

export const metadata = createSEO({
  title:
    "Software Development & AI Company in Lahore, Pakistan",

  description:
    "DevCore System delivers professional web development, mobile apps, AI agents, business automation, Shopify stores, CRM, ERP and custom software development services in Pakistan and worldwide.",

  path: "/",
});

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