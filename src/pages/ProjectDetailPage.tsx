import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { PROJECTS } from '../data/portfolio';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[projectIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[#C5F946]">404 // Not Found</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#F1EFE7]">Case Study Not Found</h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 bg-[#C5F946] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0C0C]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </main>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <main id="main-content" className="border-b border-[#242424] py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9A9A9A] hover:text-[#C5F946]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Case Studies</span>
        </Link>

        {/* Header */}
        <header className="mt-6 border-b border-[#242424] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-[#C5F946]/40 bg-[#C5F946]/10 px-2.5 py-0.5 font-mono text-xs uppercase tracking-wider text-[#C5F946]">
              {project.category}
            </span>
            <span className="font-mono text-xs text-[#8E8E8E]">{project.timeline}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-[#F1EFE7] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[#B8B8B8] sm:text-lg">{project.subtitle}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#C5F946] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0C0C]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View Repository</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#343434] bg-[#161616] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F1EFE7] hover:border-[#C5F946] hover:text-[#C5F946]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>
        </header>

        {/* Architecture Diagram */}
        <section aria-label="System Architecture" className="mt-10">
          <ArchitectureDiagram
            title={project.diagram.title}
            nodes={project.diagram.nodes}
            edges={project.diagram.edges}
          />
        </section>

        {/* Problem / Solution / Contribution */}
        <section className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="border border-[#262626] bg-[#131313] p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#C5F946]">Problem</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C4C4C4]">{project.problem}</p>
          </div>
          <div className="border border-[#262626] bg-[#131313] p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#C5F946]">Solution</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C4C4C4]">{project.solution}</p>
          </div>
          <div className="border border-[#262626] bg-[#131313] p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#C5F946]">My Contribution</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C4C4C4]">{project.contribution}</p>
          </div>
        </section>

        {/* Technical Deep Dive */}
        <section className="mt-12 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#F1EFE7]">Engineering Deep Dive</h2>
          {project.deepDive.map((block) => (
            <div key={block.title} className="border border-[#262626] bg-[#121212] p-6">
              <h3 className="font-display text-lg font-semibold text-[#F1EFE7]">{block.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {block.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#BDBDBD]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C5F946]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Stack & Outcomes */}
        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="border border-[#262626] bg-[#131313] p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#C5F946]">Tech Stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#2E2E2E] bg-[#1B1B1B] px-3 py-1 font-mono text-xs text-[#E4E4E4]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="border border-[#262626] bg-[#131313] p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#C5F946]">Verified Outcomes</h2>
            <ul className="mt-4 space-y-2.5">
              {project.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-sm text-[#D4D4D4]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C5F946]" aria-hidden="true" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next Case Study */}
        <div className="mt-14 flex items-center justify-between border-t border-[#242424] pt-8">
          <span className="font-mono text-xs uppercase tracking-wider text-[#8E8E8E]">
            Next Case Study
          </span>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 font-display text-lg font-semibold text-[#F1EFE7] hover:text-[#C5F946]"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
