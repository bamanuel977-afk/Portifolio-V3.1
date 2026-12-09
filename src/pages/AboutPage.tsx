import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProfilePortrait } from '../components/ProfilePortrait';
import { profile } from '../data/profile';
import { usePageSEO } from '../hooks/usePageSEO';

export function AboutPage() {
  usePageSEO({
    title: 'About | Amanuel Bereket',
    description:
      'About Amanuel Bereket, a software engineering student from Ethiopia exploring Artificial Intelligence, Python, backend systems, and practical software.',
  });

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 space-y-5">
          <ProfilePortrait />

          <div className="p-5 rounded-xl bg-[#101010] hairline-border space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#D7FF00]">Primary Direction</p>
              <p className="text-sm font-medium text-[#FFFFFF]">
                {profile.primaryDirection}
              </p>
            </div>

            <div className="pt-4 hairline-t flex flex-wrap gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#D7FF00] text-[#000000] text-xs font-semibold hover:bg-[#E6FF66] transition-colors whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <Link
                to="/contact"
                className="px-4 py-2.5 rounded-lg bg-[#000000] hairline-border text-xs font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors whitespace-nowrap shrink-0"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <header className="space-y-3">
            <p className="text-xs font-mono text-[#D7FF00]">About</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FFFFFF]">
              {profile.fullName}
            </h1>
            <p className="text-sm text-[#A3A3A3]">
              {profile.professionalTitle} · {profile.location}
            </p>
          </header>

          {/* Concise, honest 4-paragraph introduction */}
          <div className="space-y-5 text-base leading-[1.75] max-w-2xl">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? 'text-lg text-[#FFFFFF]' : 'text-[#A3A3A3]'}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-8 hairline-t grid grid-cols-1 sm:grid-cols-3 gap-5">
            {profile.focusAreas.map((area) => (
              <div
                key={area.title}
                className="p-5 rounded-xl bg-[#101010] hairline-border space-y-2"
              >
                <h2 className="text-sm font-semibold text-[#FFFFFF]">{area.title}</h2>
                <p className="text-xs text-[#A3A3A3] leading-relaxed">{area.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D7FF00] hover:text-[#E6FF66] transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/journey"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFFFFF] hover:text-[#D7FF00] transition-colors"
            >
              <span>Learning Journey</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
