import type { CSSProperties } from 'react';
import styles from './IntroGarden.module.css';

// Each plant starts at the baseline of its own SVG, in portrait or bank units.
type Plant = {
  part: 'lotus' | 'leaf' | 'bud' | 'pod';
  x: number;
  height: number;
  start: number;
  size?: number;
  tilt?: number;
  tone?: 'white' | 'blush' | 'pink' | 'rose';
  edge?: string;
};

const bank: Plant[] = [
  { part: 'bud', x: -62, height: 470, start: 420, tilt: -5 },
  { part: 'lotus', x: -178, height: 414, start: 260, size: 1.16, tilt: -6, edge: styles.mid },
  { part: 'lotus', x: -334, height: 284, start: 560, size: .84, tilt: -8, tone: 'blush', edge: styles.far },
  { part: 'leaf', x: -67, height: 331, start: 150, tilt: 5 },
  { part: 'leaf', x: -269, height: 204, start: 330, tilt: -8, size: .88, edge: styles.outer },
  { part: 'pod', x: -113, height: 249, start: 640, tilt: 11 },
  { part: 'lotus', x: -94, height: 131, start: 480, tilt: 5, tone: 'white', edge: styles.near },
];

const border: Plant[] = [
  { part: 'leaf', x: -306, height: 53, start: 900, tilt: -6 },
  { part: 'leaf', x: 283, height: 31, start: 960, tilt: 7 },
  { part: 'lotus', x: -232, height: 79, start: 1080, size: .81, tilt: -4, tone: 'blush' },
  { part: 'lotus', x: 224, height: 44, start: 1160, size: .94, tilt: 4 },
  { part: 'leaf', x: -104, height: 9, start: 1010, tilt: 6, size: .77 },
  { part: 'leaf', x: 122, height: 17, start: 1050, tilt: -6, size: .7 },
  { part: 'lotus', x: -117, height: 21, start: 1300, size: .8, tilt: -8 },
  { part: 'lotus', x: 89, height: 36, start: 1380, size: .76, tilt: 6, tone: 'white' },
  { part: 'lotus', x: -20, height: 6, start: 1240, size: .98, tone: 'rose' },
  { part: 'bud', x: -153, height: 61, start: 1200, size: .49, tilt: -6 },
  { part: 'bud', x: 155, height: 91, start: 1280, size: .6, tilt: 8 },
];

const hues = {
  white: ['#d1bfc3', '#fffefd', '#fff4df'],
  blush: ['#ee8f9d', '#fff1ef', '#fffef8'],
  pink: ['#e84e80', '#ffbdc8', '#fff7ee'],
  rose: ['#cb225b', '#fa769b', '#ffe9df'],
};

function GardenShapes() {
  return (
    <defs>
      {Object.entries(hues).map(([name, [tip, lip, heart]]) => (
        <linearGradient key={name} id={`lotus-${name}`} x2="0" y2="1">
          <stop stopColor={tip} />
          <stop offset=".23" stopColor={lip} />
          <stop offset=".67" stopColor={heart} />
          <stop offset="1" stopColor="#f5cf79" />
        </linearGradient>
      ))}
      <linearGradient id="lotus-fold">
        <stop stopColor="#a53450" stopOpacity=".34" />
        <stop offset=".18" stopColor="white" stopOpacity=".31" />
        <stop offset=".58" stopColor="white" stopOpacity="0" />
        <stop offset=".8" stopColor="#ad274e" stopOpacity=".23" />
        <stop offset="1" stopColor="white" stopOpacity=".64" />
      </linearGradient>
      <path id="lotus-lobe" d="M0 1C-39-19-25-60 3-86 8-58 46-31 0 1Z" />
      <g id="lotus-petal">
        <use href="#lotus-lobe" />
        <use href="#lotus-lobe" fill="url(#lotus-fold)" stroke="#b94550" strokeOpacity=".25" strokeWidth=".7" />
        <path d="M0-3Q-11-42 3-84M-2-5Q-25-40 1-80M2-4Q13-32 4-76" fill="none" stroke="#b73453" strokeOpacity=".22" strokeWidth=".6" />
      </g>
      <g id="lotus-outer">
        <use href="#lotus-petal" transform="rotate(32)" />
        <use href="#lotus-petal" transform="rotate(56)" />
        <use href="#lotus-petal" transform="rotate(74) scale(.82 1.08)" />
      </g>
      <g id="lotus-inner">
        <use href="#lotus-petal" transform="rotate(19) scale(.72 .82)" />
        <use href="#lotus-petal" transform="rotate(48) scale(1 .76)" />
      </g>
      <g id="lotus-lip">
        <use href="#lotus-petal" transform="rotate(-64) scale(1 .93)" />
        <use href="#lotus-petal" transform="rotate(63) scale(1 .95)" />
        <use href="#lotus-petal" transform="rotate(-30) scale(1 .7)" />
        <use href="#lotus-petal" transform="rotate(26) scale(1 .72)" />
        <use href="#lotus-petal" transform="scale(1.16 .5)" />
      </g>
      <g id="lotus-pollen">
        {Array.from({ length: 23 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 6 - 66}) scale(1 ${.85 + i * 7 % 9 / 40})`}>
            <path stroke="#f69f19" strokeWidth="1.7" d="M0 0Q-2-10 0-22" fill="none" />
            <ellipse cy="-23" rx="1.6" ry="2.9" fill={i % 2 ? '#ffbf10' : '#fff592'} />
          </g>
        ))}
        <ellipse cy="-18" rx="11" ry="6" fill="#ffc627" />
        <ellipse cy="-21" rx="10" ry="4" fill="#fff08e" />
        <path d="M-6-21h0m5-1h0m5 2h0m3-2h0m-10 2h0" stroke="#e7ae16" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <radialGradient id="lotus-pad" cx=".51" cy=".66" r=".68">
        <stop stopColor="#336347" />
        <stop offset=".7" stopColor="#a4cf7d" />
        <stop offset="1" stopColor="#538c5a" />
      </radialGradient>
      <linearGradient id="lotus-shade" x2=".24" y2="1">
        <stop stopColor="#072f24" stopOpacity=".59" />
        <stop offset=".77" stopColor="#173b29" stopOpacity=".19" />
        <stop offset="1" stopColor="#f7ffaf" stopOpacity=".26" />
      </linearGradient>
      <path id="lotus-cup" d="M0 2Q-28 0-48-19L-78-51 78-54 36-12Q21-1 0 2Z" />
      <g id="lotus-leaf">
        <use href="#lotus-cup" fill="currentColor" />
        <use href="#lotus-cup" fill="url(#lotus-shade)" />
        <path d="M-51-32Q-21-2 0 1Q19-5 53-39M-23-26Q-9-3 0 1Q9-5 23-31" stroke="#dff5c6" strokeOpacity=".32" strokeWidth=".85" fill="none" />
        <g transform="rotate(-4) translate(0 -46)">
          <path fill="url(#lotus-pad)" stroke="#689354" d="M-79-5Q-92-18-62-21Q-49-31-31-27Q-25-38-3-32Q18-39 32-31Q54-33 59-23Q86-21 78-7Q88 8 59 11Q53 26 28 21Q15 32-3 23Q-32 29-37 19Q-64 19-66 10Q-87 6-79-5Z" />
          <path fill="currentColor" opacity=".55" d="M-79-5Q-92-18-62-21Q-49-31-31-27Q-25-38-3-32Q18-39 32-31Q54-33 59-23Q86-21 78-7Q40-22 0 3Q-35-19-79-5Z" />
          <g fill="none" stroke="#e5f7bd" strokeWidth=".9" opacity=".68">
            <path d="M-76-6Q-44 9 0 2Q-43-4-62-20M-65 10Q-24 17 0 2Q-15 15-36 19M-30-26Q-18-8 0 2Q-8-11-3-31M-3 23L0 2Q21 14 28 21M33-30Q25-10 0 2Q39-1 58-22M76-7Q46 8 0 2Q36 14 59 11" />
          </g>
          <ellipse cy="1" rx="7" ry="2.5" fill="#e1efb3" />
          <ellipse cx="37" cy="-9" rx="4.5" ry="2.6" fill="white" opacity=".74" />
          <circle cx="45" cy="-12" r="1.3" fill="white" />
        </g>
      </g>
      <linearGradient id="lotus-sepal">
        <stop stopColor="#38623b" />
        <stop offset=".35" stopColor="#bed061" />
        <stop offset="1" stopColor="#52772b" />
      </linearGradient>
      <g id="lotus-bud">
        <use href="#lotus-petal" fill="url(#lotus-pink)" transform="scale(.8 1)" />
        <path fill="url(#lotus-sepal)" d="M0 2Q-24-17-16-47Q-14-23 0-15Q14-24 16-58Q25-16 0 2Z" />
        <path fill="url(#lotus-sepal)" d="M0 1Q-14-23-6-54Q11-29 0 1Z" />
      </g>
      <g id="lotus-pod" transform="rotate(16)">
        <path fill="url(#lotus-sepal)" d="M0 1Q-15-5-20-42H20Q13-5 0 1Z" />
        <ellipse cy="-42" rx="20" ry="11" fill="#b0be5a" stroke="#5b8137" strokeWidth="2" />
        <path stroke="#4f6825" strokeLinecap="round" strokeWidth="5" d="M-10-45h0m9-1h0m10 1h0m-15 6h0m10 1h0m10-3h0" />
      </g>
    </defs>
  );
}

function Lotus({ tone = 'pink' }: Pick<Plant, 'tone'>) {
  return (
    <g fill={`url(#lotus-${tone})`} transform={`scale(1 ${tone === 'white' ? .84 : tone === 'rose' ? .76 : 1})`}>
      <g className={styles.bloom}>
        <use href="#lotus-petal" transform="scale(.94 1.04)" />
        {[-1, 1].map(side => (
          <g key={side} transform={`scale(${side} 1)`}>
            <use href="#lotus-outer" className={styles.outerPetals} />
            <use href="#lotus-inner" />
          </g>
        ))}
        <use href="#lotus-pollen" transform="translate(0 -11) scale(1.2)" />
        <use href="#lotus-lip" transform={tone === 'blush' ? 'scale(1 .57)' : 'scale(1 .44)'} />
      </g>
    </g>
  );
}

function Plants({ plants }: { plants: Plant[] }) {
  return plants.map(({ part, x, height, start, tone, size = 1, tilt = 0, edge }, i) => {
    const root = -tilt * height / 100;
    const stem = `M${root} 12 C${root} ${-.4 * height} ${root} ${-.62 * height} 0 -${height}`;
    return (
      <g key={x} className={edge} transform={`translate(${x})`} style={{
        '--start': `${start}ms`, '--stagger': `${i * 83 % 220}ms`,
        '--below': `${height + 120}px`,
      } as CSSProperties}>
        <g className={styles.plant}>
          <path d={stem} fill="none" stroke="#4d7439" strokeWidth={part === 'leaf' ? 5 : 3.2} />
          <path d={stem} transform="translate(-.6)" fill="none" stroke="#adc361" strokeWidth="1.3" />
          <g transform={`translate(0 -${height}) rotate(${tilt}) scale(${size})`} color={tilt > 0 ? '#326a64' : '#53844a'}>
            {part === 'lotus' ? <Lotus tone={tone} /> : <use href={`#lotus-${part}`} />}
          </g>
        </g>
      </g>
    );
  });
}

export function IntroGarden() {
  return (
    <div className={styles.garden} aria-hidden="true">
      <div className={styles.side}>
        <svg className={styles.bank} viewBox="-440 -600 440 600">
          <GardenShapes />
          <Plants plants={bank} />
        </svg>
      </div>
      <svg className={styles.border} viewBox="-230 -200 460 200">
        <Plants plants={border} />
      </svg>
    </div>
  );
}
