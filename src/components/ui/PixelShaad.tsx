import styles from './PixelShaad.module.css';

// Every unit is one pixel. Keep the face and shirt separate so the head can nod.
export function PixelShaad({ talking }: { talking: boolean }) {
  return (
    <svg data-pixel-avatar="" className={styles.portrait} data-talking={talking} width="52" height="52"
      viewBox="0 0 26 26" shapeRendering="crispEdges" aria-hidden="true">
      {/* The open collar */}
      <path fill="#191b2c" d="M8 18h10v1h2v2h3v1h2v2h1v2H0v-2h1v-2h2v-1h3v-2h2z" />
      <path fill="#688de0" d="M6 22h14v1h3v1h1v2H2v-2h1v-1h3z" />
      <path fill="#3655a0" d="M2 25h2v1H2zM5 23h3v1h2v1h1v1H5zM16 25h2v-1h2v-1h2v2h2v1h-8z" />
      <path fill="#dae7ff" d="M6 22v-1h1v-1h2v1h1v1h1v2H9v-1H6zM15 22h1v-1h1v-1h2v1h1v2h-3v1h-2z" />
      <path fill="#27253a" d="M9 19h8v3h-1v2h-1v2h-4v-2h-1v-2H9z" />
      <path fill="#b66845" d="M10 20h6v2h-1v1h-1v1h-2v-1h-1v-1h-1z" />

      <g className={styles.head}>
        {/* Ears, jaw and light */}
        <path fill="#211b26" d="M5 8h16v3h2v1h1v3h-1v1h-2v2h-2v2h-2v1h-2v1h-4v-1H9v-1H7v-2H5v-2H3v-1H2v-3h1v-1h2z" />
        <path fill="#b56544" d="M3 12h3v3H4v-1H3zM20 12h3v2h-1v1h-2z" />
        <path fill="#60362e" d="M6 7h14v10h-1v1h-1v1h-2v1h-6v-1H8v-1H7v-1H6z" />
        <path fill="#cb7950" d="M6 6h14v10h-2v1h-2v1h-6v-1H8v-1H6z" />
        <path fill="#eda76e" d="M7 10h3V8h5V6h2v2h2v7h-1v1h-2v1h-6v-1H8v-1H7z" />
        <path fill="#ffbf83" d="M8 11h4v2H8zM14 10h4v3h-4zM12 13h2v2h-2z" />
        <path fill="#cb744b" d="M7 15h3v1H7zM16 15h3v1h-3zM12 15h2v1h-2z" />
        {/* Brows, eyes and smile */}
        <path fill="#45262a" d="M8 10h3v1H8zM15 10h3v1h-3z" />
        <g className={styles.eyes}>
          <path fill="#251c26" d="M9 12h2v3H9zM16 12h2v3h-2z" />
          <path fill="#fff8df" d="M9 12h1v1H9zM16 12h1v1h-1z" />
        </g>
        {talking ? (
          <g>
            <path fill="#35202a" d="M10 16h6v2h-1v1h-4v-1h-1z" />
            <path fill="#fff6de" d="M11 16h4v1h-4z" />
            <path fill="#ef8272" d="M12 18h2v1h-2z" />
          </g>
        ) : (
          <path fill="#43242a" d="M11 16h1v1h-1zM12 17h3v1h-3zM15 16h1v1h-1z" />
        )}
        {/* Side-swept curls */}
        <path fill="#191824" d="M2 6h2V4h2V3h2V2h2V1h2V0h5v1h2v2h3v1h1v2h1v3h-1v2h-2v2h-1v-3h-1V8h-2V7h-1V6h-1v2h-2v1h-3v1H7v1H6v2H5v-2H3v-1H2V9H1V7h1z" />
        <path fill="#343042" d="M2 7h3V5h2V4h2V3h2V2h2V1h3v1h2v2h-1v1h-2V4h-2v1h-2v2H9v1H5v1H3V8H2zM18 4h3v1h1v2h1v1h-2V7h-2V6h-2V5h1z" />
        <path fill="#514958" d="M4 6h3V5h2v1H8v1H4zM10 3h2V2h3v1h-2v1h-3zM19 4h2v1h-2z" />
        <path fill="#242333" d="M10 6h2V5h2v1h-1v1h-3zM6 8h2v1H6zM20 8h2v2h-1V9h-1z" />
      </g>
      {/* The mobile greeting pivots at the cuff, just outside the shoulder. */}
      <g data-wave="" className={styles.wave}>
        <path fill="#191b2c" d="M23 23h3v-2h2v-2h4v5h-2v2h-7z" />
        <path fill="#688de0" d="M25 24h2v-2h3v1h-1v2h-4z" />
        <path fill="#dae7ff" d="M27 21h2v1h2v1h-2v-1h-2z" />
        <g className={styles.hand}>
          <path fill="#211b26" d="M26 14h2v-4h2V9h3v1h2v2h1v5h-1v2h-2v2h-5v-3h-1v-1h-1z" />
          <path fill="#cb7950" d="M27 15h2v-4h1v4h1v-5h1v5h1v-4h1v4h1v2h-1v1h-2v2h-3v-3h-1v-1h-1z" />
          <path fill="#ffbf83" d="M27 15h2v-4h1v4h1v-5h1v5h1v-4h1v5h-1v1h-1v1h-3v-2h-2z" />
        </g>
      </g>
    </svg>
  );
}
