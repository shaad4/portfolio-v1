import { useEffect, useSyncExternalStore } from 'react';

const preference = 'portfolio-muted';
const cues = {
  click: 'click',
  'portfolio:kick': 'kick',
  'portfolio:goal': 'goal',
  'portfolio:burst': 'burst',
} as const;
type Cue = (typeof cues)[keyof typeof cues];

let sessionEnabled: boolean | undefined;

function readPreference() {
  if (sessionEnabled !== undefined) return sessionEnabled;
  try {
    return !localStorage.getItem(preference);
  } catch {
    return true;
  }
}

function subscribe(update: () => void) {
  window.addEventListener('storage', update);
  window.addEventListener('portfolio:audio', update);
  return () => {
    window.removeEventListener('storage', update);
    window.removeEventListener('portfolio:audio', update);
  };
}

// Short, non-musical foley. Reuse one noise buffer for all the textures.
function makePlayer(context: AudioContext) {
  const noise = context.createBuffer(1, context.sampleRate, context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  function hit(frequency: number, volume: number, duration: number, delay = 0) {
    const start = context.currentTime + delay;
    const source = context.createBufferSource();
    const tone = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = noise;
    tone.type = 'lowpass';
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + .002);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    source.connect(tone).connect(gain).connect(context.destination);
    source.start(start, Math.random() * (1 - duration), duration);
  }

  return (cue: Cue) => {
    switch (cue) {
      case 'click':
        hit(5000, .095, .038);
        break;
      case 'kick':
        hit(330, .58, .18);
        hit(2500, .12, .065);
        break;
      case 'goal':
        hit(1200, .22, .24);
        hit(3500, .09, .32, .06);
        break;
      case 'burst':
        hit(460, .43, .3);
        for (let i = 0; i < 9; i++) {
          hit(950 + Math.random() * 1900, .16 - i * .014, .09, i * i * .006);
        }
    }
  };
}

export function useInterfaceSounds() {
  const enabled = useSyncExternalStore(subscribe, readPreference, () => true);

  useEffect(() => {
    if (!enabled || !window.AudioContext) return;
    let audio: AudioContext | undefined;
    let play: ReturnType<typeof makePlayer> | undefined;

    // Browsers let us start audio on a user gesture, including the first long press.
    function unlock() {
      if (!audio) {
        audio = new AudioContext();
        play = makePlayer(audio);
      }
      if (audio.state === 'suspended') void audio.resume().catch(() => {});
    }

    function cue(event: Event) {
      if (event.type === 'click') {
        const target = event.target;
        if (!(target instanceof Element) || target.closest('[data-silent]') ||
          !target.closest('a, button:not([data-level]), summary, label:has(input[type=radio])')) return;
      }
      unlock();
      play?.(cues[event.type as keyof typeof cues]);
    }

    const events = Object.keys(cues);
    window.addEventListener('pointerdown', unlock);
    for (const type of events) window.addEventListener(type, cue);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      for (const type of events) window.removeEventListener(type, cue);
      void audio?.close();
    };
  }, [enabled]);

  function toggle() {
    try {
      if (enabled) localStorage.setItem(preference, '1');
      else localStorage.removeItem(preference);
      sessionEnabled = undefined;
    } catch {
      sessionEnabled = !enabled;
    }
    window.dispatchEvent(new Event('portfolio:audio'));
  }

  return { enabled, toggle };
}
