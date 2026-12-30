'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import styles from './ProjectDialog.module.css';

export function ProjectDialog({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const startY = useRef(0);
  const [closing, setClosing] = useState(false);
  const router = useRouter();

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    // The notes can mount after the dialog's loading state.
    function scrollToNotes(event: Event) {
      const notes = event.target;
      if (notes instanceof HTMLDetailsElement && notes.open) notes.scrollIntoView({ block: 'nearest' });
    }
    element.addEventListener('toggle', scrollToNotes, true);
    return () => {
      element.removeEventListener('toggle', scrollToNotes, true);
      element.close();
    };
  }, []);

  function release() {
    dialog.current?.style.removeProperty('translate');
  }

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
        <div className={styles.controls}>
          <div
            className={styles.grip}
            data-pressable
            aria-hidden="true"
            onPointerDown={event => {
              if (!event.isPrimary) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              startY.current = event.clientY;
            }}
            onPointerMove={event => {
              if (event.currentTarget.hasPointerCapture(event.pointerId) && dialog.current) {
                dialog.current.style.translate = `0 ${Math.max(0, event.clientY - startY.current)}px`;
              }
            }}
            onPointerUp={event => {
              if (!event.isPrimary) return;
              if (event.clientY - startY.current > 60) setClosing(true);
              else release();
            }}
            onPointerCancel={release}
          />
          <button className={styles.close} type="button" aria-label="Close project" onClick={() => setClosing(true)}>
            <X size={18} strokeWidth={1.8} />
          </button>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </dialog>
  );
}
