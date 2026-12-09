import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Pure Web Audio API subtle warm bronze ambient synthesizer.
 * Disabled by default; only initializes after explicit user click toggle.
 */
export function useAmbientSound() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const stopAudio = useCallback(() => {
    if (gainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      gainRef.current.gain.cancelScheduledValues(now);
      gainRef.current.gain.setTargetAtTime(0.0001, now, 0.12);
    }
    setTimeout(() => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
        gainRef.current = null;
      }
    }, 260);
  }, []);

  const playChime = useCallback((freq = 440) => {
    if (!ctxRef.current || !gainRef.current) return;
    try {
      const ctx = ctxRef.current;
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      noteGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.75);
      osc.connect(noteGain);
      noteGain.connect(gainRef.current);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch {
      // Audio playback blocked or unavailable
    }
  }, []);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) {
        try {
          const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const ctx = new AudioCtx();
          const master = ctx.createGain();
          master.gain.setValueAtTime(0.0001, ctx.currentTime);
          master.gain.exponentialRampToValueAtTime(0.32, ctx.currentTime + 0.5);
          master.connect(ctx.destination);

          // Soft warm bronze harmonic drone (D3 + A3)
          const freqs = [146.83, 220.0];
          freqs.forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const oscGain = ctx.createGain();
            osc.type = idx === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(f, ctx.currentTime);
            oscGain.gain.setValueAtTime(idx === 0 ? 0.045 : 0.018, ctx.currentTime);
            osc.connect(oscGain);
            oscGain.connect(master);
            osc.start();
          });

          ctxRef.current = ctx;
          gainRef.current = master;
          setTimeout(() => playChime(587.33), 120);
        } catch {
          return false;
        }
      } else {
        stopAudio();
      }
      return next;
    });
  }, [playChime, stopAudio]);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  return { enabled, toggle, playChime };
}
