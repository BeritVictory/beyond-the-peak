"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Opt-in ambient mountain wind generator using Web Audio API.
 * Disabled by default per accessibility and UX requirements.
 */
export function AudioToggle() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const toggleAudio = async () => {
    if (!enabled) {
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
            data[i] *= 2.8;
          }

          const noise = ctx.createBufferSource();
          noise.buffer = buffer;
          noise.loop = true;

          const filter = ctx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.value = 260;
          filter.Q.value = 0.9;

          const gain = ctx.createGain();
          gain.gain.value = 0.06;

          noise.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          noise.start();

          ctxRef.current = ctx;
          gainRef.current = gain;
        } else {
          await ctxRef.current.resume();
          if (gainRef.current) {
            gainRef.current.gain.setTargetAtTime(
              0.06,
              ctxRef.current.currentTime,
              0.25
            );
          }
        }
        setEnabled(true);
      } catch {
        setEnabled(false);
      }
    } else {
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
