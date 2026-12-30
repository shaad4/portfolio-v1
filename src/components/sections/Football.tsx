'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import styles from './Football.module.css';

const Shootout = dynamic(() => import('./Shootout'), {
  loading: () => <div className={styles.field} role="status"><span className="sr-only">Loading shootout</span></div>,
});

export function Football() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <button type="button" className={styles.kick} aria-label="Kick me! Play a penalty shootout" aria-haspopup="dialog"
        onClick={() => {
          setPlaying(true);
          dialog.current?.showModal();
        }}>
        <span className={styles.hint} aria-hidden="true">
          <svg viewBox="0 0 42 26" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M40 5C29 3 11 4 3 22m-1-9 1 10 10-5" />
          </svg>
          Kick me
        </span>
        <Image src="/favicon.svg" unoptimized width={40} height={40} alt="" draggable={false} />
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-label="Penalty shootout"
        onClose={() => setPlaying(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <div className={styles.head}>
            <strong>Penalty shootout</strong>
            <button type="button" aria-label="Close shootout" onClick={() => dialog.current?.close()}><X size={19} /></button>
          </div>
          {playing && <Shootout />}
        </div>
      </dialog>
    </>
  );
}
