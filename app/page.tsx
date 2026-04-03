import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { SupervisorsSection } from "@/components/sections/supervisors-section"
import { ResearchSection } from "@/components/sections/research-section"
import { PublicationSection } from "@/components/sections/publication-section"
import { TeachingSection } from "@/components/sections/teaching-section"
import { ContactSection } from "@/components/sections/contact-section"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <SupervisorsSection />
        <ResearchSection />
        <PublicationSection />
        <TeachingSection />
        <ContactSection />
      </main>
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Xiaoyun Tang
        </div>
      </footer>
    </div>
  )
}
