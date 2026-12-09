import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects';
import { profile } from '../data/profile';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectVisual } from '../components/ProjectVisual';
import { usePageSEO } from '../hooks/usePageSEO';

export function ProjectDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  usePageSEO({
    title: project ? `${project.title} | Amanuel Bereket` : 'Project Not Found | Amanuel Bereket',
    description: project
      ? project.shortDescription
      : 'The requested project could not be found.',
  });

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center space-y-6">
        <p className="text-xs font-mono text-[#D7FF00]">404</p>
        <h1 className="text-3xl font-semibold text-[#FFFFFF]">
          Project not found.
        </h1>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D7FF00] text-[#000000] text-sm font-semibold hover:bg-[#E6FF66] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const related = projects.filter((p) => project.relatedSlugs.includes(p.slug));

  return (
    <article className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14">
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-[#A3A3A3] hover:text-[#D7FF00] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Header + Conceptual Visual */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className="font-mono text-[#D7FF00]">{project.status}</span>
            <span aria-hidden="true" className="text-[#A3A3A3]/40">·</span>
            <span className="text-[#A3A3A3]">{project.category}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FFFFFF]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D7FF00] text-[#000000] text-sm font-semibold hover:bg-[#E6FF66] transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>View Repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#000000] hairline-border text-sm font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4 text-[#D7FF00]" />
                <span>Follow Updates on GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-[#D7FF00]" />
              </a>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#000000] hairline-border text-sm font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-4 h-4 text-[#D7FF00]" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          {!project.repoUrl && (
            <p className="text-xs text-[#A3A3A3]">
              Dedicated public repository link is not published yet.
            </p>
          )}
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-[#101010] hairline-border">
          <ProjectVisual visualId={project.visualId} title={project.title} />
        </div>
      </header>

      {/* Details */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 hairline-t">
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-2.5">
            <h2 className="text-xl font-semibold text-[#FFFFFF]">Overview</h2>
            <p className="text-base text-[#A3A3A3] leading-relaxed">{project.overview}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-xl bg-[#101010] hairline-border space-y-2">
              <h2 className="text-sm font-semibold text-[#D7FF00]">Problem</h2>
              <p className="text-sm text-[#A3A3A3] leading-relaxed">{project.problem}</p>
            </div>
            <div className="p-6 rounded-xl bg-[#101010] hairline-border space-y-2">
              <h2 className="text-sm font-semibold text-[#D7FF00]">Approach</h2>
              <p className="text-sm text-[#A3A3A3] leading-relaxed">{project.approach}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-[#FFFFFF]">
              Features &amp; Direction
            </h2>
            <ul className="space-y-3">
              {project.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex gap-3.5 text-sm sm:text-base text-[#A3A3A3] pb-3 hairline-b last:border-b-0"
                >
                  <span className="font-mono text-xs text-[#D7FF00] pt-1 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="p-6 rounded-xl bg-[#101010] hairline-border space-y-5">
            <div className="space-y-1">
              <h2 className="text-xs font-mono text-[#D7FF00]">Status</h2>
              <p className="text-base font-semibold text-[#FFFFFF]">{project.status}</p>
            </div>

            <div className="pt-4 hairline-t space-y-1">
              <h2 className="text-xs font-mono text-[#D7FF00]">Category</h2>
              <p className="text-sm text-[#A3A3A3]">{project.category}</p>
            </div>

            <div className="pt-4 hairline-t space-y-2">
              <h2 className="text-xs font-mono text-[#D7FF00]">Technologies</h2>
              <p className="text-sm font-mono text-[#FFFFFF] leading-relaxed">
                {project.techStack.join(' · ')}
              </p>
            </div>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="pt-12 hairline-t space-y-8">
          <h2 className="text-2xl font-semibold tracking-tight text-[#FFFFFF]">
            Related Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((rel) => (
              <ProjectCard key={rel.id} project={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
