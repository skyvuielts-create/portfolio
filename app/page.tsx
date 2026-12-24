import { SiteHeader } from '@/components/portfolio/site-header'
import { HeroSection } from '@/components/portfolio/hero-section'
import { AboutSection } from '@/components/portfolio/about-section'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { SkillsSection } from '@/components/portfolio/skills-section'
import { AchievementsSection } from '@/components/portfolio/achievements-section'
import { ReflectionSection } from '@/components/portfolio/reflection-section'
import { ContactSection } from '@/components/portfolio/contact-section'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <ReflectionSection />
        <ContactSection />
      </main>
    </>
  )
}
