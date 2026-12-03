// Christmas sounds for One Question Market — all synthesized with the
// Web Audio API, no audio files needed. Sound starts only after the user
// taps something (browsers block audio before a gesture), and there is a
// mute toggle. Adapted from the proven Aevum sounds.ts pattern.
let ctx: AudioContext | null = null;
let enabled = localStorage.getItem("oqm-sound") !== "off";

export function isEnabled(): boolean {
  return enabled;
}

export function setEnabled(on: boolean): void {
  enabled = on;
  localStorage.setItem("oqm-sound", on ? "on" : "off");
}

export function unlock(): void {
  if (!ctx) {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") void ctx.resume();
}

function tone(
  freq: number,
  startAt: number,
  dur: number,
  type: OscillatorType,
  vol: number,
): void {
  if (!enabled || !ctx) return;
  const t0 = ctx.currentTime + startAt;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** Soft pop for button taps. */
export function pop(): void {
  tone(620, 0, 0.08, "sine", 0.08);
}

/** Bright chime when prices load or a market is picked. */
export function chime(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((f, i) => tone(f, i * 0.09, 0.35, "triangle", 0.12));
}

/** Jingle Bells opening phrase, for a landed trade. */
export function jingleBells(): void {
  // E E E | E E E | E G C D E — the line everyone knows.
  const notes: Array<[number, number]> = [
    [659.25, 0],
    [659.25, 0.18],
    [659.25, 0.36],
    [659.25, 0.54],
    [659.25, 0.72],
    [659.25, 0.9],
    [659.25, 1.08],
    [783.99, 1.26],
    [523.25, 1.44],
    [587.33, 1.62],
    [659.25, 1.8],
  ];
  for (const [f, at] of notes) tone(f, at, 0.2, "triangle", 0.11);
  // A couple of sleigh-bell sparkles on top.
  tone(2093, 0.36, 0.1, "sine", 0.03);
  tone(2093, 0.9, 0.1, "sine", 0.03);
  tone(2637, 1.8, 0.15, "sine", 0.03);
}

/** Short happy jingle (kept for small wins). */
export function jingle(): void {
  const notes: Array<[number, number]> = [
    [659.25, 0],
    [783.99, 0.12],
    [880, 0.24],
    [783.99, 0.36],
    [659.25, 0.48],
    [523.25, 0.6],
  ];
  for (const [f, at] of notes) tone(f, at, 0.22, "triangle", 0.1);
}

/** Soft low boop when something fails. */
export function error(): void {
  tone(180, 0, 0.18, "square", 0.04);
}
