import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Industries from "@/components/Industries";
import Services from "@/components/Services";
import CaseStudy from "@/components/CaseStudy";
import Process from "@/components/Process";
import Founder from "@/components/Founder";
import News from "@/components/News";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <Hero />
      <Stats />
      <Industries />
      <Services />
      <CaseStudy />
      <Process />
      <Founder />
      <News />
      <Contact />
      <Footer />
    </>
  );
}
