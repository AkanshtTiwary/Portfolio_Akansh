import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { TimelineSection } from '../components/TimelineSection';
import { EngineeringPlayground } from '../components/EngineeringPlayground';

export function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <TimelineSection />
      <EngineeringPlayground />
    </main>
  );
}
