'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Check, MousePointer2, Play, RotateCcw, ScanSearch } from 'lucide-react';
import styles from './LoopPreview.module.css';

const trail = ['Open contact form', 'Draft a message', 'Inspect review screen'];
const report = trail.length + 1;

function BrowserFrame({ step }: { step: number }) {
  return (
    <div className={styles.browser} aria-hidden="true">
      <div className={styles.bar}><i /> shaad.site</div>
      <div className={styles.view} key={step}>
        {step <= 1 && <>
          <strong>Hi, I’m Shaad.</strong>
          <span className={styles.target}>Let’s connect <ArrowRight size={13} /></span>
        </>}
        {step === 2 && <>
          <strong>Your message</strong>
          <span className={styles.draft}>Can we talk about a project?</span>
          <span className={styles.target}>Review <ArrowRight size={13} /></span>
        </>}
        {step >= 3 && <>
          <strong>Looks good?</strong>
          <span>Can we talk about a project?</span>
          <div className={styles.evidence}><span>Previous step</span><span>Go back</span></div>
        </>}
        {step > 0 && step < report && <MousePointer2 className={styles.pointer} fill="#8858f7" size={26} />}
      </div>
    </div>
  );
}

export function LoopPreview() {
  const [step, setStep] = useState(0);
  const finished = step === report;
  const playing = step > 0 && !finished;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setStep(step + 1), 1600);
    return () => window.clearTimeout(timer);
  }, [step, playing]);

  return (
    <div className={styles.preview} role="group" aria-label="Loop sample browser replay">
      <div className={styles.brand}><span>Loop</span> Sample run</div>
      <div className={styles.run}>
        <BrowserFrame step={step} />
        <div className={styles.panel}>
          <div role="status" aria-atomic="true">
            {finished ? <>
              <span className={styles.badge}><ScanSearch size={16} /> UX finding</span>
              <strong>Two ways back</strong>
              <div>“Previous step” and “Go back” look alike. Clarify with “Edit message” and “Close form”.</div>
            </> : <>
              <strong>Find the contact form</strong>
              <ol>
                {trail.map((label, index) => (
                  <li key={label} aria-current={step === index + 1 ? 'step' : undefined}>
                    <span>{step > index + 1 ? <Check size={13} aria-label="Done" /> : index + 1}</span>
                    {label}
                  </li>
                ))}
              </ol>
            </>}
          </div>
          <button type="button" onClick={() => setStep(playing ? report : 1)}>
            {finished ? <><RotateCcw size={15} /> Replay</> :
              playing ? <>Skip to report <ArrowRight size={15} /></> :
              <><Play size={14} fill="currentColor" /> Start replay</>}
          </button>
        </div>
      </div>
    </div>
  );
}
