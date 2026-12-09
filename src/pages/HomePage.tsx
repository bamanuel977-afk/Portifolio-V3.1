import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../sections/Hero';
import { GitHubSection } from '../sections/GitHub';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { usePageSEO } from '../hooks/usePageSEO';

export function HomePage() {
  usePageSEO({
    title: 'Amanuel Bereket | AI & Software Developer',
    description:
      'Portfolio of Amanuel Bereket, an AI & Software Developer and software engineering student from Ethiopia exploring artificial intelligence and practical software development.',
  });

  return (
    <div>
      {/* 1. Hero with Interactive 3D Neural Network */}
      <Hero />

      {/* 2. What I'm Focusing On (Concise 3-column summary) */}
      <section className="py-16 sm:py-20 hairline-t bg-[#101010]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFFFF]">
              Focus Areas
            </h2>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D7FF00] hover:text-[#E6FF66] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Skills</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {profile.focusAreas.map((area, idx) => (
              <div
                key={area.title}
                className="p-6 rounded-xl bg-[#000000] hairline-border space-y-3"
              >
                <span className="font-mono text-xs text-[#D7FF00] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-[#FFFFFF]">{area.title}</h3>
                <p className="text-sm text-[#A3A3A3] leading-relaxed">{area.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Projects */}
      <section className="py-16 sm:py-20 hairline-t">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFFFF]">
                Projects
              </h2>
              <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                Active builds, AI experiments, and early software concepts—labeled honestly by
                current stage.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D7FF00] hover:text-[#E6FF66] transition-colors whitespace-nowrap shrink-0"
            >
              <span>All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Live Public GitHub Repositories */}
      <GitHubSection />

      {/* 5. Direct Contact Callout */}
      <section className="py-16 hairline-t">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#101010] hairline-border flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-[#FFFFFF]">
                Want to connect?
              </h2>
              <p className="text-sm sm:text-base text-[#A3A3A3]">
                Reach out regarding AI learning, software collaborations, or project feedback.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#D7FF00] text-[#000000] text-sm font-semibold hover:bg-[#E6FF66] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
