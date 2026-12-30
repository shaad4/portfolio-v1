'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import styles from './ProjectDialog.module.css';

export function ProjectDialog({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const router = useRouter();

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    const notes = element.querySelector('details');
    function scrollToNotes() {
      if (notes?.open) notes.scrollIntoView({ block: 'nearest' });
    }
    notes?.addEventListener('toggle', scrollToNotes);
    return () => {
      notes?.removeEventListener('toggle', scrollToNotes);
      element.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      className={styles.dialog}
      data-closing={closing}
      onCancel={event => { event.preventDefault(); setClosing(true); }}
      onClick={event => { if (event.target === event.currentTarget) setClosing(true); }}
      onAnimationEnd={event => {
        if (closing && event.target === event.currentTarget && !event.pseudoElement) router.back();
      }}
    >
      <div className={styles.body}>
        <button className={styles.close} type="button" aria-label="Close project" onClick={() => setClosing(true)}>
          <X size={18} strokeWidth={1.8} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
