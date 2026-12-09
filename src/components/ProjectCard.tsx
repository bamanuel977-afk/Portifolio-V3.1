import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col rounded-xl bg-[#101010] hairline-border overflow-hidden transition-colors duration-200 hover:border-[#D7FF00]/50">
      <Link to={`/projects/${project.slug}`} className="block hairline-b">
        <ProjectVisual visualId={project.visualId} title={project.title} />
      </Link>

      <div className="flex flex-col flex-1 p-6 gap-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="font-mono text-[#D7FF00]">{project.status}</span>
          <span aria-hidden="true" className="text-[#A3A3A3]/40">·</span>
          <span className="text-[#A3A3A3]">{project.category}</span>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-tight text-[#FFFFFF] group-hover:text-[#D7FF00] transition-colors">
            <Link to={`/projects/${project.slug}`} className="focus:outline-none">
              {project.title}
            </Link>
          </h3>
          <p className="text-sm text-[#A3A3A3] leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        <p className="mt-auto pt-3 hairline-t text-xs font-mono text-[#A3A3A3]">
          {project.techStack.join(' / ')}
        </p>

        <div className="pt-1">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFFFFF] hover:text-[#D7FF00] transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-4 h-4 text-[#D7FF00] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
