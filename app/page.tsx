import Hero from "@/components/Hero"
import About from "@/components/About"
import Education from "@/components/Education"
import Certifications from "@/components/Certifications"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Testimonials from "@/components/Testimonials"
import Contact from "@/components/Contact"
import LegacyWatermarks from "@/components/LegacyWatermarks"

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Subtle Global Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-[#e5c185]/[0.04] blur-[130px]" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 rounded-full bg-rose-500/[0.03] blur-[130px]" />
      </div>

      {/* Barely-visible Subliminal Legacy & Bloodline Watermarks across the whole site */}
      <LegacyWatermarks />

      <div className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Certifications />
        <Skills />
        <Projects />
        <Testimonials />
        <Contact />
      </div>
    </div>
  )
}
