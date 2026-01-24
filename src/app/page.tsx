"use client";

import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Utilities from "@/components/Utilities";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import { portfolioData } from "@/lib/StaticData";

export default function Home() {
  return (
    <main>
      <Hero data={portfolioData.hero} />
      <About data={portfolioData.about} />
      <Skills data={portfolioData.skills} />
      <Experience data={portfolioData.experience} />
      <Projects data={portfolioData.projects} />
      <Utilities />
      <Education data={portfolioData.education} />
      <Contact data={portfolioData.contact} />
    </main>
  );
}
