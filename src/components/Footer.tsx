import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { profile } from '../data/profile';
import { getActiveSocialLinks } from '../data/socialLinks';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const year = new Date().getFullYear();
  const activeLinks = getActiveSocialLinks();

  return (
    <footer className="mt-24 bg-[#000000] hairline-t">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 hairline-b">
          <div className="space-y-1.5">
            <Link
              to="/"
              className="text-base font-semibold tracking-tight text-[#FFFFFF] hover:text-[#D7FF00] transition-colors"
            >
              {profile.fullName}
            </Link>
            <p className="text-sm text-[#A3A3A3]">
              {profile.professionalTitle} · {profile.primaryDirection}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A3A3A3]"
          >
            <Link to="/" className="hover:text-[#FFFFFF] transition-colors">Home</Link>
            <Link to="/about" className="hover:text-[#FFFFFF] transition-colors">About</Link>
            <Link to="/projects" className="hover:text-[#FFFFFF] transition-colors">Projects</Link>
            <Link to="/skills" className="hover:text-[#FFFFFF] transition-colors">Skills</Link>
            <Link to="/journey" className="hover:text-[#FFFFFF] transition-colors">Journey</Link>
            <Link to="/contact" className="hover:text-[#FFFFFF] transition-colors">Contact</Link>
            {activeLinks.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#FFFFFF] hover:text-[#D7FF00] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D7FF00]" />
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p>© {year} {profile.fullName}.</p>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#D7FF00] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Intro</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
