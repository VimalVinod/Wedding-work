import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const AudioPlayer: React.FC<{ isOpened: boolean }> = ({ isOpened }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  // Soft romantic harmonic progression notes (C major / A minor pentatonic frequencies)
  const melodyNotes = [
    261.63, 329.63, 392.0, 523.25, 659.25, 523.25, 392.0, 329.63,
    220.0, 261.63, 329.63, 440.0, 523.25, 440.0, 329.63, 261.63,
    349.23, 440.0, 523.25, 698.46, 523.25, 440.0, 349.23, 261.63,
    196.0, 246.94, 293.66, 392.0, 493.88, 392.0, 293.66, 246.94
  ];

  const playRomanticChime = useCallback(() => {
    if (!audioCtxRef.current || !isPlayingRef.current) return;
    const ctx = audioCtxRef.current;
    let step = 0;

    const playNextNote = () => {
      if (!isPlayingRef.current) return;
      try {
        const now = ctx.currentTime;
        const freq = melodyNotes[step % melodyNotes.length];
        step++;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Warm sine + subtle triangle overtone
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        // Soft, gentle envelope (resembling a warm harp / celeste)
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.045, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 1.7);

        timerRef.current = window.setTimeout(playNextNote, 420);
      } catch {
        // Safe fallback
      }
    };

    playNextNote();
  }, []);

  const startAudio = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      isPlayingRef.current = true;
      setIsPlaying(true);
      playRomanticChime();
    } catch {
      // Audio autoplay restrictions safely handled
    }
  }, [playRomanticChime]);

  const stopAudio = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const toggleMusic = () => {
    setHasInteracted(true);
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  // Start music automatically once invitation is revealed
  useEffect(() => {
    if (isOpened && !hasInteracted && !isPlaying) {
      startAudio();
    }
  }, [isOpened, hasInteracted, isPlaying, startAudio]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopAudio]);

  if (!isOpened) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <button
        onClick={toggleMusic}
        id="wedding-audio-toggle"
        aria-label={isPlaying ? "Mute ambient music" : "Play ambient music"}
        className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#2f4f3e]/90 hover:bg-[#2f4f3e] text-[#f4d98e] border border-[#d4af37]/40 shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-[#d4af37] animate-pulse" />
            <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
              <span className="w-0.5 h-full bg-[#d4af37] rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-0.5 h-2/3 bg-[#f4d98e] rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-0.5 h-4/5 bg-[#d4af37] rounded-full animate-bounce" />
            </span>
            <span className="text-xs font-medium tracking-wider text-[#f8f4ec] pr-1 hidden sm:inline">
              Music
            </span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-gray-300 group-hover:text-[#f4d98e]" />
            <Music className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#d4af37]" />
            <span className="text-xs font-medium tracking-wider text-gray-300 pr-1 hidden sm:inline">
              Play Music
            </span>
          </>
        )}
      </button>
    </div>
  );
};
