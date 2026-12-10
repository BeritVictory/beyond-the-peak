"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AUDIO_SRC = "/audio/dua-nhau-di-tron.mp3";

/**
 * Ambient music player for "Đưa nhau đi trốn".
 * Attempts to start automatically on visit (and falls back to starting on first
 * user gesture if the browser's autoplay policy blocks unmuted playback),
 * while keeping an explicit accessible toggle button.
 */
export function AudioToggle() {
  const [enabled, setEnabled] = useState(false);
  const userMutedRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      audio.volume = 0.65;
      await audio.play();
      setEnabled(true);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.65;
    audioRef.current = audio;

    let active = true;

    const tryAuto = async () => {
      if (!active || userMutedRef.current) return;
      await startPlayback();
    };
    tryAuto();

    const onFirstGesture = async () => {
      if (!active || userMutedRef.current) return;
      const ok = await startPlayback();
      if (ok) {
        window.removeEventListener("pointerdown", onFirstGesture);
        window.removeEventListener("keydown", onFirstGesture);
      }
    };

    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("keydown", onFirstGesture, { passive: true });

    return () => {
      active = false;
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
      audio.pause();
      audioRef.current = null;
    };
  }, [startPlayback]);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!enabled) {
      userMutedRef.current = false;
      await startPlayback();
    } else {
      userMutedRef.current = true;
      audio.pause();
      setEnabled(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-pressed={enabled}
      aria-label={
        enabled ? "Tắt nhạc nền Đưa nhau đi trốn" : "Bật nhạc nền Đưa nhau đi trốn"
      }
      title={enabled ? "Tắt nhạc nền" : "Bật nhạc nền Đưa nhau đi trốn"}
      className="inline-flex items-center gap-2 border border-mist/35 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-snow/85 transition-colors hover:border-sandstone hover:text-sandstone"
    >
      {enabled ? (
        <Volume2 className="h-3.5 w-3.5 text-sandstone" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-mist" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">
        {enabled ? "Âm thanh: Bật" : "Âm thanh: Tắt"}
      </span>
    </button>
  );
}
