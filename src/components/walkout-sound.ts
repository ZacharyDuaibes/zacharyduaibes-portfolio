// Both sounds are synthesized locally. Only the sound button can unlock audio.
export function playWalkoutSound(audio: AudioContext, kind: "crowd" | "kick") {
  if (audio.state !== "running") return;
  const now = audio.currentTime;
  const gain = audio.createGain();
  gain.connect(audio.destination);
  if (kind === "kick") {
    const thud = audio.createOscillator();
    thud.frequency.setValueAtTime(135, now);
    thud.frequency.exponentialRampToValueAtTime(40, now + 0.13);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.23, now + 0.009);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    thud.connect(gain);
    thud.start(now);
    thud.stop(now + 0.19);
    return;
  }
  const duration = 0.95;
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * duration), audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const crowd = audio.createBufferSource();
  crowd.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(600, now);
  filter.frequency.linearRampToValueAtTime(1150, now + 0.4);
  filter.Q.value = 0.65;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.32);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  crowd.connect(filter).connect(gain);
  crowd.start();
}
