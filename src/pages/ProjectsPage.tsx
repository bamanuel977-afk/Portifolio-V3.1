import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { projects, ProjectStatus } from '../data/projects';
import { usePageSEO } from '../hooks/usePageSEO';

const STATUS_FILTERS: ('All' | ProjectStatus)[] = [
  'All',
  'Experimental',
  'In development',
  'Concept',
];

export function ProjectsPage() {
  usePageSEO({
    title: 'Projects | Amanuel Bereket',
    description:
      'Projects, experiments, and concepts by Amanuel Bereket including JARVIS, PARTTRACE, Ethiopian Entrance Exam Bot, QELVI, NEXORA, and CALCVERSE.',
  });

  const [selectedStatus, setSelectedStatus] = useState<'All' | ProjectStatus>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (selectedStatus !== 'All' && p.status !== selectedStatus) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedStatus, query]);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-10">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono text-[#D7FF00]">Projects</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FFFFFF]">
          Projects &amp; Concepts
        </h1>
        <p className="text-base text-[#A3A3A3] leading-relaxed">
          Each project clearly shows whether it is an experiment, in development, or an early
          concept.
        </p>
      </header>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 hairline-b">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter projects by status"
        >
          {STATUS_FILTERS.map((status) => {
            const active = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#D7FF00] text-[#000000]'
                    : 'bg-[#101010] text-[#A3A3A3] hover:text-[#FFFFFF] hairline-border'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#A3A3A3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#101010] hairline-border text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3]/60 focus:border-[#D7FF00] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="p-10 rounded-xl bg-[#101010] hairline-border text-center space-y-3">
          <p className="text-sm text-[#FFFFFF]">No projects matched your filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedStatus('All');
              setQuery('');
            }}
            className="text-xs font-medium text-[#D7FF00] hover:text-[#E6FF66] underline underline-offset-4 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
