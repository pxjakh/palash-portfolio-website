import { useSyncExternalStore } from "react";

/**
 * Small synthesized sound effects. Off until the visitor turns them on, and
 * no audio is created before then.
 */

const KEY = "sound";
const listeners = new Set<() => void>();
let enabled: boolean | undefined;
let context: AudioContext | undefined;

function isEnabled(): boolean {
  if (enabled === undefined) {
    try {
      enabled = localStorage.getItem(KEY) === "on";
    } catch {
      enabled = false;
    }
  }
  return enabled;
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

export function useSoundEnabled(): boolean {
  return useSyncExternalStore(subscribe, isEnabled, () => false);
}

interface Note {
  from: number;
  to: number;
  length: number;
  volume: number;
  type?: OscillatorType;
  after?: number;
}

const sounds = {
  tick: [{ from: 1500, to: 900, length: 0.035, volume: 0.05 }],
  lift: [{ from: 300, to: 520, length: 0.09, volume: 0.09 }],
  land: [
    { from: 210, to: 90, length: 0.13, volume: 0.22 },
    { from: 1900, to: 700, length: 0.025, volume: 0.05, type: "triangle" },
  ],
  right: [
    { from: 587, to: 587, length: 0.12, volume: 0.09 },
    { from: 880, to: 880, length: 0.2, volume: 0.09, after: 0.09 },
  ],
  wrong: [{ from: 220, to: 165, length: 0.22, volume: 0.13, type: "triangle" }],
} satisfies Record<string, Note[]>;

export type SoundName = keyof typeof sounds;

export function playSound(name: SoundName): void {
  if (!isEnabled()) return;
  context ??= new AudioContext();
  if (context.state === "suspended") void context.resume();
  const notes: Note[] = sounds[name];
  for (const note of notes) {
    const start = context.currentTime + (note.after ?? 0);
    const end = start + note.length;
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.type = note.type ?? "sine";
    tone.frequency.setValueAtTime(note.from, start);
    tone.frequency.exponentialRampToValueAtTime(note.to, end);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(note.volume, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    tone.connect(gain).connect(context.destination);
    tone.start(start);
    tone.stop(end + 0.02);
  }
}

export function toggleSound(): void {
  enabled = !isEnabled();
  try {
    localStorage.setItem(KEY, enabled ? "on" : "off");
  } catch {
    // Storage can be blocked; the choice still applies for this visit.
  }
  for (const listener of listeners) listener();
  playSound("right");
}
