"use client";

import { Volume2, VolumeX } from "lucide-react";
import { toggleSound, useSoundEnabled } from "@/lib/sound";

export function SoundToggle({ className }: { className: string }) {
  const on = useSoundEnabled();
  const Icon = on ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      data-silent
      aria-pressed={on}
      aria-label="Sound effects"
      title={on ? "Turn sounds off" : "Turn sounds on"}
      onClick={toggleSound}
      className={className}
    >
      <Icon aria-hidden className="size-5" />
    </button>
  );
}
