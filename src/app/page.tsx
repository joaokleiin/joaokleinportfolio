import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import CTA from "@/components/sections/CTA";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import ProblemSolution from "@/components/sections/ProblemSolution";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Stats from "@/components/sections/Stats";
import TechStack from "@/components/sections/TechStack";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <Services />
        <Projects />
        <ProblemSolution />
        <HowItWorks />
        <About />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
