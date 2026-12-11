import { Hero } from '../components/Hero';
import { ProjectsSection } from '../components/ProjectsSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { LanguagesSection } from '../components/LanguagesSection';

export function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <ProjectsSection />
      <AboutSection />
      <SkillsSection />
      <LanguagesSection />
    </main>
  );
}
