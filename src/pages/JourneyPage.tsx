import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { journeyEntries } from '../data/journey';
import { usePageSEO } from '../hooks/usePageSEO';

export function JourneyPage() {
  usePageSEO({
    title: 'Learning Journey | Amanuel Bereket',
    description:
      'Amanuel Bereket software engineering learning journey from programming fundamentals toward AI engineering.',
  });

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-14">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono text-[#D7FF00]">Learning Journey</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FFFFFF]">
          How I&apos;m Growing Toward AI Engineering
        </h1>
        <p className="text-base text-[#A3A3A3] leading-relaxed">
          An honest overview of the stages shaping my path in software engineering and
          artificial intelligence.
        </p>
      </header>

      <ol className="space-y-5">
        {journeyEntries.map((entry) => (
          <li
            key={entry.id}
            className="grid grid-cols-1 md:grid-cols-12 gap-5 p-6 sm:p-7 rounded-xl bg-[#101010] hairline-border"
          >
            <div className="md:col-span-3 space-y-1">
              <p className="font-mono text-sm text-[#D7FF00] tabular-nums">
                {entry.stage}
              </p>
              <p className="text-xs font-mono text-[#A3A3A3]">{entry.focus}</p>
            </div>

            <div className="md:col-span-9 space-y-2">
              <h2 className="text-lg sm:text-xl font-semibold text-[#FFFFFF]">
                {entry.title}
              </h2>
              <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                {entry.description}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="pt-4 flex flex-wrap items-center gap-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D7FF00] text-[#000000] text-sm font-semibold hover:bg-[#E6FF66] transition-colors"
        >
          <span>See Projects</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/skills"
          className="px-5 py-3 rounded-lg bg-[#000000] hairline-border text-sm font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors"
        >
          View Skills
        </Link>
      </div>
    </div>
  );
}
