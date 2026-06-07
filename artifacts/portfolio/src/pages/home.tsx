import Navbar from "@/components/layout/navbar";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Experience from "@/components/sections/experience";
import Skills from "@/components/sections/skills";
import AiTools from "@/components/sections/ai-tools";
import EducationAwards from "@/components/sections/education-awards";
import Spotlight from "@/components/sections/spotlight";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-secondary selection:text-secondary-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <AiTools />
        <Experience />
        <Skills />
        <EducationAwards />
        <Spotlight />
        <Contact />
      </main>
    </div>
  );
}
