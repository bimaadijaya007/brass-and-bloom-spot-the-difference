// Tiny procedural sound kit: no audio files, everything synthesised.
let ctx = null;
function ensure() {
  if (!ctx && typeof window !== 'undefined' && window.AudioContext) {
    ctx = new window.AudioContext();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  const ac = ensure(); if (!ac) return;
  const osc = ac.createOscillator(), amp = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  const t = ac.currentTime + start;
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}
export const sounds = {
  found(streak = 1) { tone(660 + streak * 40, 0, 0.16, 'triangle'); tone(990 + streak * 40, 0.07, 0.2, 'triangle'); },
  miss() { tone(160, 0, 0.22, 'sawtooth', 0.05); },
  hint() { tone(1180, 0, 0.14, 'sine', 0.08); tone(1180, 0.18, 0.14, 'sine', 0.08); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle')); },
  win() { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.13, 0.36, 'triangle')); },
  tick() { tone(880, 0, 0.06, 'square', 0.03); },
};
