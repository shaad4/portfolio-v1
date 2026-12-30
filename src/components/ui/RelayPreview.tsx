'use client';

import { useRef, useState } from 'react';
import {
  Check, Play, RotateCcw, Send, Sparkles, UserRoundCheck, X, Zap,
} from 'lucide-react';
import styles from './RelayPreview.module.css';

const steps = [
  { name: 'Trigger', icon: Zap, color: '#7941ef' },
  { name: 'AI draft', icon: Sparkles, color: '#3945ea' },
  { name: 'Review', icon: UserRoundCheck, color: '#c25800' },
  { name: 'Email', icon: Send, color: '#0b9e48' },
];

const states = {
  ready: {
    title: 'New request from Mira',
    detail: 'Run the workflow to draft a reply.',
    button: 'Run workflow', icon: Play, completed: 0,
  },
  review: {
    title: 'Draft awaiting approval',
    detail: '“Hi Mira, we received your request. We’ll follow up tomorrow.”',
    button: 'Approve', icon: Check, completed: 2,
  },
  approved: {
    title: 'Workflow complete',
    detail: 'You approved the reply. The demo simulated delivery.',
    button: 'Run again', icon: RotateCcw, completed: 4,
  },
  declined: {
    title: 'Email skipped',
    detail: 'You declined the draft, so the workflow stopped.',
    button: 'Run again', icon: RotateCcw, completed: 3,
  },
};

export function RelayPreview() {
  const [stage, setStage] = useState<keyof typeof states>('ready');
  const primary = useRef<HTMLButtonElement>(null);
  const { title, detail, button, icon: ActionIcon, completed } = states[stage];

  return (
    <div role="group" aria-label="Relay email workflow demo" className={styles.scene}>
      <div className={styles.editor}>
        <div className={styles.bar}>
          <span className={styles.lights} />
          Relay
          <span>Workflow demo</span>
        </div>
        <div className={styles.canvas} aria-hidden="true">
          {steps.map(({ name, icon: Icon, color }, index) => (
            <div className={styles.step} key={name}
              data-active={stage === 'review' && index === completed}
              data-skipped={stage === 'declined' && index === completed}>
              <Icon color={color} />
              {name}
              {index < completed && <Check className={styles.tick} />}
              {index !== steps.length - 1 && (
                <svg className={styles.edge} viewBox="0 0 40 24" fill="none" stroke="currentColor">
                  <path d="M0 19C20 19 20 5 38 5m-4-3 4 3-4 3" />
                </svg>
              )}
            </div>
          ))}
        </div>
        <div className={styles.footer}>
          <div role="status" aria-atomic="true">
            <strong>{title}</strong>
            {detail}
          </div>
          <div className={styles.actions}>
            <button type="button" ref={primary}
              onClick={() => setStage(stage === 'review' ? 'approved' : 'review')}>
              <ActionIcon size={15} aria-hidden="true" />
              {button}
            </button>
            {stage === 'review' && (
              <button type="button" onClick={() => {
                setStage('declined');
                primary.current?.focus();
              }}>
                <X size={15} aria-hidden="true" />
                Decline
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
