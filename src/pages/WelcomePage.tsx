import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { WelcomeScene } from '../three/WelcomeScene';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useAmbientSound } from '../hooks/useAmbientSound';

interface WelcomePageProps {
  onComplete: (rememberSkip: boolean) => void;
}

interface WelcomeBeat {
  id: number;
  headline: string;
  body: string;
}

const WELCOME_BEATS: WelcomeBeat[] = [
  {
    id: 0,
    headline: "Hello, I'm Amanuel.",
    body: "Hey! Welcome to my corner of the internet.",
  },
  {
    id: 1,
    headline: 'Exploring AI engineering.',
    body: "I'm learning to build intelligent systems and exploring the world of AI engineering.",
  },
  {
    id: 2,
    headline: 'One line of code at a time.',
    body: "I enjoy coding, AI, and occasionally fighting bugs. AI is getting smarter — I'm trying to keep up.",
  },
  {
    id: 3,
    headline: "Let's explore.",
    body: 'See what I am learning, building, and sharing on GitHub.',
  },
];

export function WelcomePage({ onComplete }: WelcomePageProps) {
  const reducedMotion = useReducedMotion();
  const { enabled: soundEnabled, toggle: toggleSound, playChime } = useAmbientSound();

  const [stage, setStage] = useState<number>(reducedMotion ? 3 : 0);
  const [rememberChoice, setRememberChoice] = useState<boolean>(false);
  const [noteIndex, setNoteIndex] = useState<number>(0);
  const [pulseSignal, setPulseSignal] = useState<number>(1);
  const [exiting, setExiting] = useState<boolean>(false);

  const finishIntro = useCallback(() => {
    if (exiting) return;
    setExiting(true);
    playChime(659.25);
    window.setTimeout(() => {
      onComplete(rememberChoice);
    }, reducedMotion ? 80 : 360);
  }, [exiting, onComplete, playChime, reducedMotion, rememberChoice]);

  // Short, smooth 4-stage progression (~5.5 seconds total), always skippable immediately
  useEffect(() => {
    if (reducedMotion) {
      setStage(3);
      return;
    }
    const timings = [1500, 1900, 2100];
    if (stage >= 3) return;
    const timer = window.setTimeout(() => {
      setStage((prev) => Math.min(prev + 1, 3));
      setPulseSignal((p) => p + 1);
    }, timings[stage]);
    return () => window.clearTimeout(timer);
  }, [stage, reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishIntro();
      else if (e.key === 'ArrowRight') setStage((s) => Math.min(s + 1, 3));
      else if (e.key === 'ArrowLeft') setStage((s) => Math.max(s - 1, 0));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finishIntro]);

  const handleCoreInteract = useCallback(() => {
    setPulseSignal((p) => p + 1);
    setNoteIndex((prev) => (prev + 1) % profile.welcomeMessages.length);
    playChime(523.25);
  }, [playChime]);

  const activeBeat = WELCOME_BEATS[stage] || WELCOME_BEATS[3];
  const currentNote = profile.welcomeMessages[noteIndex];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-[#000000] text-[#FFFFFF] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Amanuel Bereket Portfolio"
    >
      {/* Full-bleed 3D Neural Network Canvas */}
      <div className="absolute inset-0">
        <WelcomeScene
          stage={stage}
          reducedMotion={reducedMotion}
          pulseSignal={pulseSignal}
          onCoreInteract={handleCoreInteract}
        />
      </div>

      {/* Subtle vertical edge readability gradients (no backdrop-blur over WebGL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#000000] via-[#000000]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#000000] via-[#000000]/90 to-transparent"
      />

      {/* Top minimal bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-5">
        <span className="text-sm sm:text-base font-semibold tracking-tight text-[#FFFFFF]">
          {profile.fullName}
        </span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable subtle sound'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#101010] hairline-border text-xs font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#D7FF00]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#A3A3A3]" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={finishIntro}
            className="px-4 py-2 rounded-lg bg-[#000000] hairline-border text-xs font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Skip Intro
          </button>
        </div>
      </div>

      {/* Subtle interactive humor line (click to pulse network & cycle line) */}
      <div className="relative z-10 flex justify-center px-5 pointer-events-none">
        <button
          type="button"
          onClick={handleCoreInteract}
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#101010] hairline-border text-xs font-mono text-[#D7FF00] hover:border-[#D7FF00]/60 transition-colors cursor-pointer"
          title="Click to pulse neural network"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>{currentNote}</span>
        </button>
      </div>

      {/* Bottom consolidated HUD dock */}
      <div className="relative z-10 mt-auto w-full max-w-2xl mx-auto px-5 sm:px-8 pb-6 sm:pb-8">
        <div className="rounded-xl bg-[#101010]/95 hairline-border p-5 sm:p-6 space-y-5">
          {/* Progress tabs */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Intro steps">
            {WELCOME_BEATS.map((beat) => (
              <button
                key={beat.id}
                type="button"
                role="tab"
                aria-selected={stage === beat.id}
                aria-label={`Step ${beat.id + 1}`}
                onClick={() => {
                  setStage(beat.id);
                  setPulseSignal((p) => p + 1);
                }}
                className="group flex-1 py-2 cursor-pointer focus:outline-none"
              >
                <span
                  className={`block h-1 rounded-full transition-colors duration-200 ${
                    beat.id <= stage
                      ? 'bg-[#D7FF00]'
                      : 'bg-[#292929] group-hover:bg-[#A3A3A3]'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="min-h-[76px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBeat.id}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reducedMotion ? 0 : -4 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-1.5"
              >
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFFFF]">
                  {activeBeat.headline}
                </h1>
                <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                  {activeBeat.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="pt-3 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2.5 text-xs text-[#A3A3A3] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberChoice}
                onChange={(e) => setRememberChoice(e.target.checked)}
                className="w-4 h-4 rounded border-[#292929] bg-[#000000] accent-[#D7FF00] cursor-pointer"
              />
              <span>Skip intro next time</span>
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={finishIntro}
                className="px-4 py-2.5 rounded-lg bg-[#000000] hairline-border text-xs font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Skip Intro
              </button>

              <button
                type="button"
                onClick={finishIntro}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#D7FF00] text-[#000000] text-xs font-bold tracking-wide hover:bg-[#E6FF66] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>ENTER PORTFOLIO</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
