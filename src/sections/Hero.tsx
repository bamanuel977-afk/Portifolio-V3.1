import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroScene } from '../three/HeroScene';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Clear identity, AI engineering direction, real actions */}
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center space-y-6"
          >
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-[#D7FF00]">
                {profile.fullName}
              </p>
              <p className="text-xs font-mono text-[#A3A3A3]">
                {profile.professionalTitle} · {profile.primaryDirection}
              </p>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.08] text-[#FFFFFF]">
              {profile.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed max-w-xl">
              {profile.heroDescription}
            </p>

            {/* Primary Acid Lemon CTA + Secondary Monochrome CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#D7FF00] text-[#000000] text-sm font-semibold hover:bg-[#E6FF66] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-lg bg-[#000000] hairline-border text-sm font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-[#D7FF00]" />
              </a>

              <Link
                to="/about"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#000000] hairline-border text-sm font-medium text-[#A3A3A3] hover:text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors whitespace-nowrap shrink-0"
              >
                About
              </Link>
            </div>
          </motion.div>

          {/* Right column: Interactive 3D Neural Network & Data Flow */}
          <motion.div
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-2xl bg-[#101010] hairline-border overflow-hidden flex items-center justify-center"
          >
            <HeroScene reducedMotion={reducedMotion} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
