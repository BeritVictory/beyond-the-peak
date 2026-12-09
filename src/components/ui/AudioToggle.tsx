"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const TARGET_GAIN = 0.16;

/**
 * Ambient mountain wind generator using Web Audio API.
 * Attempts to start automatically on visit (or on first user gesture if browser autoplay policy suspends AudioContext),
 * while keeping an explicit accessible toggle button.
 */
export function AudioToggle() {
  const [enabled, setEnabled] = useState(false);
  const userMutedRef = useRef(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const startAudio = useCallback(async () => {
    try {
      if (!ctxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        const ctx = new AudioCtx();
        const bufferSize = ctx.sampleRate * 3;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 3.2;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 260;
        filter.Q.value = 0.9;

        const gain = ctx.createGain();
        gain.gain.value = TARGET_GAIN;

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();

        ctxRef.current = ctx;
        gainRef.current = gain;
      }

      if (ctxRef.current.state === "suspended") {
        await ctxRef.current.resume();
      }

      if (ctxRef.current.state === "running") {
        if (gainRef.current) {
          gainRef.current.gain.setTargetAtTime(
            TARGET_GAIN,
            ctxRef.current.currentTime,
            0.25
          );
        }
        setEnabled(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    let active = true;

    const tryAutoStart = async () => {
      if (!active || userMutedRef.current) return;
      await startAudio();
    };

    tryAutoStart();

    const onFirstGesture = async () => {
      if (!active || userMutedRef.current) return;
      const started = await startAudio();
      if (started) {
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
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, [startAudio]);

  const toggleAudio = async () => {
    if (!enabled) {
      userMutedRef.current = false;
      await startAudio();
    } else {
      userMutedRef.current = true;
      if (ctxRef.current && gainRef.current) {
        gainRef.current.gain.setTargetAtTime(
          0.0,
          ctxRef.current.currentTime,
          0.2
        );
        setTimeout(() => {
          ctxRef.current?.suspend().catch(() => {});
        }, 240);
      }
      setEnabled(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-pressed={enabled}
      aria-label={
        enabled ? "Tắt âm thanh gió núi" : "Bật âm thanh gió núi nhẹ"
      }
      title={enabled ? "Tắt âm thanh nền" : "Bật âm thanh gió núi"}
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
