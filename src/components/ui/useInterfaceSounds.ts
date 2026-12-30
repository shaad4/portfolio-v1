import { useEffect, useSyncExternalStore } from 'react';

const preference = 'portfolio-muted';
const cues = {
  click: 'click',
  'portfolio:kick': 'kick',
  'portfolio:save': 'save',
  'portfolio:goal': 'goal',
  'portfolio:perfect': 'perfect',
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

  function hit(frequency: number, volume: number, duration: number, delay = 0, attack = .002) {
    const start = context.currentTime + delay;
    const source = context.createBufferSource();
    const tone = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = noise;
    tone.type = 'lowpass';
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + attack);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    source.connect(tone).connect(gain).connect(context.destination);
    source.start(start, Math.random() * (1 - duration), duration);
  }

  // The low thump of the compressed ball dies away under the surface noise.
  function thump(volume: number) {
    const start = context.currentTime;
    const ball = context.createOscillator();
    const gain = context.createGain();
    ball.frequency.setValueAtTime(163, start);
    ball.frequency.exponentialRampToValueAtTime(64, start + .095);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + .004);
    gain.gain.exponentialRampToValueAtTime(.0001, start + .14);
    ball.connect(gain).connect(context.destination);
    ball.start(start);
    ball.stop(start + .15);
  }

  return (cue: Cue) => {
    switch (cue) {
      case 'click':
        hit(5000, .095, .038);
        break;
      case 'kick':
        thump(.135);
        hit(500, .38, .17);
        hit(3200, .11, .048);
        break;
      case 'save':
        thump(.07);
        hit(1480, .23, .095);
        hit(3300, .09, .06, .018);
        break;
      case 'goal':
        hit(950, .21, .18);
        hit(4300, .085, .29, .04);
        hit(2700, .044, .21, .12);
        break;
      case 'perfect':
        // A swell of crowd noise followed by a short scatter of applause.
        hit(1200, .11, .94, .06, .24);
        hit(2100, .065, .91, .19, .26);
        for (let i = 0; i < 18; i++) {
          hit(1400 + Math.random() * 2000, .08, .1, .13 + i * .047 + Math.random() * .04);
        }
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
          !target.closest('a, button:not([data-level]), summary, input[type=radio]')) return;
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
