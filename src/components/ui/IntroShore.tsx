import styles from './IntroShore.module.css';

// The two palms share one stepped silhouette. All drawing coordinates are
// whole pixels, including the gaps cut into the fronds.
function Palms() {
  return (
    <svg className={styles.palms} viewBox="0 0 80 72" shapeRendering="crispEdges">
      <defs>
        <g id="shore-palm">
          <path d="M0 0h3v8H1v7h-2v6h-2v7h-1v9h-1v8h1v6h1v4h-8V42h1V31h1v-7h2v-7h2v-5h2V7h2V3h1Z" />
          <path className={styles.light} d="M0 7h2v1H0zM-2 13h2v1h-2zM-4 19h2v1h-2zM-6 26h3v1h-3zM-7 34h3v1h-3zM-8 43h3v1h-3z" />
          <g className={styles.crown}>
            <path d="M0 1v-5h-2v-3h-3v-2h-4v-2h-7v1h-3v2h-3v2h5v-1h4v2h3v-1h2v3h3v2h3v2Z
              M1 0v-5h1v-4h2v-3h3v-2h7v1h4v2h3v2h-5v-1h-3v2h-2v-2H9v4H6v2H4v4Z" />
            <path d="M1 1v-3h-7v-1h-9v1h-5v2h-4v2h-2v3h-2v5h2V8h3V5h2v2h2V4h4V2h2v2h3V2h5V1Z
              M0 0h5v-3h4v-2h10v2h4v2h3v3h2v5h-2V5h-4V2h-2v2h-2V1h-4v-2h-2v2H7v1H0Z" />
            <path d="M1 1H-8v2h-4v2h-3v3h-2v4h-1v6h2v-3h2v-4h2v2h2V8h3V6h3V4h4Z
              M2 0h8v2h5v2h3v3h2v4h1v6h-2v-3h-2v-3h-2v-3h-2v2h-2V6H8V4H4v1H2Z
              M2 2h4v4h2v5h1v7H7v-4H5V9H3V6H2Z" />
            <path className={styles.light} d="M-10 0h6v1h-6zM6-2h4v1H6zM-3-5h2v2h-2zM2 3H0v2h2z" />
            <path d="M-4 4h3v3h-3zM3 5h2v3H3z"/>
          </g>
        </g>
      </defs>
      <g transform="translate(19 34) scale(-.65 .65)" opacity=".64">
        <use href="#shore-palm" />
      </g>
      <use href="#shore-palm" x="50" y="15" />
      <path d="M0 72v-1h6v-2h5v-2h4v-2h4v-4h2v3h3v-2h2v3h6v2h4v-3h8v2h5v-3h3v3h2v-5h2v4h4v2h4v2h6v2h8v1Z" />
    </svg>
  );
}

function Hills() {
  return (
    <svg className={styles.hills} viewBox="0 0 160 50" shapeRendering="crispEdges">
      <path className={styles.sun} d="M90 27v-8h2v-4h3v-3h4v-2h8v2h4v3h3v4h2v8h-2v4h-3v3h-4v2h-8v-2h-4v-3h-3v-4Z" />
      <path className={styles.ridge} d="M0 50V35h12v-4h9v-4h8v-3h10v-2h7v-3h8v-3h6v-2h6v2h5v2h4v3h6v3h6v2h4v2h7v1h9v-2h5v-3h5v-2h5v-2h6v2h4v3h4v2h5v4h3v3h6v3h4v3h4v3h2v7Z" />
      <path opacity=".16" d="M0 50V38h13v-3h14v3h10v3h9v-4h8v-3h6v-2h10v-3h9v-2h9v2h8v3h7v2h6v3h9v4h6v-2h7v-3h9v-2h7v3h7v3h6v10Z" />
      <path opacity=".32" d="M0 50v-4h18v-2h16v-2h8v2h12v2h12v2h14v-2h9v-3h12v-2h16v-2h10v2h10v3h7v1h8v3h8v2Z" />
    </svg>
  );
}

function Houseboat() {
  return (
    <svg className={styles.boat} viewBox="0 0 72 33" shapeRendering="crispEdges">
      <g className={styles.bob}>
        {/* Woven roof, open windows and a pennant on the bow. */}
        <path d="M7 19V9h2V7h2V5h4V4h29v1h5v2h2v2h2v10h-3v-6H9v6Z" />
        <path d="M10 13h2v6h-2zm7 0h2v6h-2zm7 0h2v6h-2zm7 0h2v6h-2zm7 0h2v6h-2zm7 0h2v6h-2zM58 1h1v18h-1z" />
        <path className={styles.light} d="M11 10h2V8h3V7h20v1H17v1h-3v2h-3zM39 5h2v1h2v2h2v4h-1V9h-2V7h-3z" />
        <path className={styles.flag} d="M58 1v4h-5v1h-5V5h2V3h-2V2h5V1Z" />
        <path d="M0 14h4v2h4v2h52v-1h4v-2h3v-3h4v2h-1v3h-2v2h-3v2h-4v2h-5v1H12v-1H8v-2H5v-2H2v-2H0Z" />
        <path className={styles.light} d="M11 20h38v1H11z" />
        <path opacity=".42" d="M0 26h24v1H0zm30 0h35v1H30zM9 29h7v1H9zm13 0h32v1H22zm7 3h9v1h-9z" />
      </g>
    </svg>
  );
}

export function IntroShore() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.guides} />
      <div className={styles.registration} />
      <Hills />
      <div className={styles.horizon} />
      <Palms />
      <svg className={styles.birds} viewBox="0 0 60 24" shapeRendering="crispEdges">
        <defs>
          <path id="shore-bird" d="M0 0h4v1h2v2h2V1h2V0h4v2h-3v1H9v2H5V3H3V2H0Z" />
        </defs>
        <g><use href="#shore-bird" /></g>
        <g transform="translate(24 14) scale(.8)"><use href="#shore-bird" /></g>
        <g transform="translate(46 4) scale(.6)"><use href="#shore-bird" /></g>
      </svg>
      <svg className={styles.ripples} viewBox="0 0 400 22" fill="none" stroke="currentColor" strokeWidth=".8" strokeLinecap="square">
        <path d="M22 1h23m5 0h53m8 0h8m11 0h83m5 0h27m21 0h44m40 0h35" opacity=".52" />
        <path d="M38 4h18m5 0h24m9 0h8M32 7h9m7 0h5m7 0h19M44 10h13m8 0h10M55 14h11M70 18h7" />
        <path d="M14 9h9m65 2h13m-8 4h5M123 6h21m-1 2h8m13 5h14m5 0h2m18-9h12m8 0h14m13 13h7m14-8h16m78-3h12m-8 7h3" opacity=".6" />
      </svg>
      <Houseboat />
    </div>
  );
}
