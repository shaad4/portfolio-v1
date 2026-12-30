'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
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

export function Football({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function close() {
    dialog.current?.close();
  }

  return (
    <dialog ref={dialog} className={styles.dialog} aria-label="Penalty shootout"
      onClose={onClose} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div>
        <div className={styles.head}>
          <strong>Penalty shootout</strong>
          <button type="button" aria-label="Close shootout" onClick={close}><X size={19} /></button>
        </div>
        <Shootout onDone={close} />
      </div>
    </dialog>
  );
}
