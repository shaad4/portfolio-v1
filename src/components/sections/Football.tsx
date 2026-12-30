'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import styles from './Football.module.css';

function ShootoutSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading shootout</span>
      <div className={styles.field} aria-hidden="true">
        <svg className="skeleton" viewBox="0 0 420 280" width="100%" height="100%" fill="var(--bg-body)">
          <path d="M0 156H420M54 156V60H366V156M0 190H420" fill="none" stroke="var(--bg-body)" strokeWidth="4" />
          <circle cx="210" cy="217" r="25" />
        </svg>
      </div>
      <div className={styles.scoreSkeleton} aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => <i key={index} className="skeleton" />)}
      </div>
    </div>
  );
}

const Shootout = dynamic(() => import('./Shootout'), { loading: ShootoutSkeleton });

export function Football() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <p>
        I love football.{' '}
        <button type="button" className={styles.play} aria-haspopup="dialog"
          onClick={() => {
            setPlaying(true);
            dialog.current?.showModal();
          }}>
          Play a penalty shootout
          <Image src="/favicon.svg" unoptimized width={17} height={17} alt="" draggable={false} />
        </button>
      </p>
      <dialog ref={dialog} className={styles.dialog} aria-label="Penalty shootout"
        onClose={() => setPlaying(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <div className={styles.head}>
            <strong>Penalty shootout</strong>
            <button type="button" aria-label="Close shootout" onClick={() => dialog.current?.close()}><X size={19} /></button>
          </div>
          {playing && <Shootout onDone={() => dialog.current?.close()} />}
        </div>
      </dialog>
    </>
  );
}
