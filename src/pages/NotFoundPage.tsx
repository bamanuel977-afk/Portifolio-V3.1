import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSEO } from '../hooks/usePageSEO';

export function NotFoundPage() {
  usePageSEO({
    title: '404 | Amanuel Bereket',
    description: 'The requested page could not be found.',
  });

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-28 text-center space-y-6">
      <p className="font-mono text-sm text-[#D7FF00]">404</p>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#FFFFFF]">
        Page not found.
      </h1>
      <p className="text-base text-[#A3A3A3] max-w-md mx-auto leading-relaxed">
        The route you visited does not exist. Return to the homepage or browse projects.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D7FF00] text-[#000000] text-sm font-semibold hover:bg-[#E6FF66] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </Link>
        <Link
          to="/projects"
          className="px-5 py-2.5 rounded-lg bg-[#000000] hairline-border text-sm font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors"
        >
          Projects
        </Link>
      </div>
    </div>
  );
}
