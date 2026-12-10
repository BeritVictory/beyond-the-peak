"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AUDIO_SRC = "/audio/dua-nhau-di-tron.mp3";

/**
 * Ambient music player for "Đưa nhau đi trốn".
 * Attempts to auto-play on visit. When browser autoplay policy blocks unmuted
 * playback before a gesture, it starts automatically on the user's first
 * click, tap, key press, or wheel scroll (unless the user explicitly muted it),
 * while keeping an explicit accessible toggle button.
 */
export function AudioToggle() {
  const [enabled, setEnabled] = useState(false);
  const userMutedRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.65;
    audioRef.current = audio;

    let active = true;

    const onPlay = () => {
      if (active) setEnabled(true);
    };
    const onPause = () => {
      if (active) setEnabled(false);
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const removeGestureListeners = () => {
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("touchstart", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
      window.removeEventListener("wheel", onFirstGesture);
    };

    const tryPlay = () => {
      if (!active || userMutedRef.current) return;
      audio
        .play()
        .then(() => {
          removeGestureListeners();
        })
        .catch(() => {
          // Autoplay blocked until first user gesture
        });
    };

    const onFirstGesture = () => {
      tryPlay();
    };

    tryPlay();

    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("touchstart", onFirstGesture, { passive: true });
    window.addEventListener("keydown", onFirstGesture, { passive: true });
    window.addEventListener("wheel", onFirstGesture, { passive: true });

    return () => {
      active = false;
      removeGestureListeners();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!enabled) {
      userMutedRef.current = false;
      audio.volume = 0.65;
      audio.play().catch(() => {});
    } else {
      userMutedRef.current = true;
      audio.pause();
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
