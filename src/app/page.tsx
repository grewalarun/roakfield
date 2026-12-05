import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import KeywordMarquee from "@/components/sections/KeywordMarquee";
import Products from "@/components/sections/Products";
import Purpose from "@/components/sections/Purpose";
import Services from "@/components/sections/Services";
import Founder from "@/components/sections/Founder";
import Pillars from "@/components/sections/Pillars";
import WhyUs from "@/components/sections/WhyUs";
import WhoWeServe from "@/components/sections/WhoWeServe";
import Process from "@/components/sections/Process";
import CTABand from "@/components/sections/CTABand";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <KeywordMarquee />
      <Products />
      <Purpose />
      <Services />
      <Founder />
      <Pillars />
      <WhyUs />
      <WhoWeServe />
      <Process />
      <CTABand />
      <Contact />
    </main>
  );
}
