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
      <main id="main-content" className="mx-auto max-w-[1200px] bg-black px-5 py-24 text-center text-white sm:px-8">
        <p className="font-mono text-[13px] text-[#CFF56A]">404</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-white">Case Study Not Found</h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#CFF56A] px-5 py-2.5 text-sm font-medium text-[#161616]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </main>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <main id="main-content" className="bg-black py-14 text-white lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A1AA] hover:text-[#CFF56A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All selected work</span>
        </Link>

        {/* Header */}
        <header className="mt-6 border-b border-white/15 pb-8">
          <p className="font-mono text-[13px] text-[#CFF56A]">
            {project.category} · {project.timeline}
          </p>

          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-[65ch] text-lg text-[#A1A1AA]">{project.subtitle}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#CFF56A] px-5 py-2.5 text-sm font-medium text-[#161616] hover:bg-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View Repository</span>
            </a>
            {project.slug === 'serviq' && (
              <a className="text-[#CFF56A] underline" href="https://github.com/AryanCodeWizard/Serviq">Original project by AryanCodeWizard</a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:border-[#CFF56A] hover:text-[#CFF56A]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>
        </header>

        {/* Interactive Architecture Diagram */}
        <section aria-label="System Architecture" className="mt-10">
          <ArchitectureDiagram
            title={project.diagram.title}
            nodes={project.diagram.nodes}
            edges={project.diagram.edges}
          />
        </section>

        {/* Live Deployment Screenshots (if present) */}
        {project.screenshots && project.screenshots.length > 0 && (
          <section aria-label="Live Deployment Screenshots" className="mt-12">
            <h2 className="font-display text-2xl font-bold text-white">Live Deployment</h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure key={shot.src} className="border border-white/15 bg-[#0A0A0A] p-2">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                  <figcaption className="px-2 pt-2 text-sm text-[#A1A1AA]">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Problem / Solution / Contribution */}
        <section className="mt-12 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-3">
          <div>
            <h2 className="font-display text-lg font-bold text-white">Problem</h2>
            <p className="mt-2 max-w-[65ch] text-[#A1A1AA]">{project.problem}</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">How it works</h2>
            <p className="mt-2 max-w-[65ch] text-[#A1A1AA]">{project.solution}</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">My role</h2>
            <p className="mt-2 max-w-[65ch] text-[#A1A1AA]">{project.contribution}</p>
          </div>
        </section>

        {/* Technical Deep Dive */}
        <section className="mt-12 space-y-8 border-t border-white/15 pt-10">
          <h2 className="font-display text-2xl font-bold text-white">Engineering Deep Dive</h2>
          {project.deepDive.map((block) => (
            <div key={block.title}>
              <h3 className="font-display text-lg font-semibold text-white">{block.title}</h3>
              <ul className="mt-3 max-w-[65ch] list-disc space-y-2 pl-5 text-[#A1A1AA]">
                {block.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Stack & Outcomes */}
        <section className="mt-12 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-lg font-bold text-white">Tech Stack</h2>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {project.stack.map((tech) => (
                <span key={tech} className="font-mono text-[13px] text-[#A1A1AA]">
                  #{tech}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">Running the project</h2>
            <ul className="mt-3 max-w-[65ch] list-disc space-y-2 pl-5 text-[#A1A1AA]">
              {project.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next Case Study */}
        <div className="mt-14 flex items-center justify-between border-t border-white/15 pt-8">
          <span className="text-sm text-[#A1A1AA]">Next Case Study</span>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 font-display text-lg font-semibold text-white hover:text-[#CFF56A]"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
