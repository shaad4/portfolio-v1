import {
  CloudUpload, Layers, MousePointer2, Play, Plus, Send, Settings2,
  Sparkles, UserRoundCheck, Zap,
} from 'lucide-react';
import styles from './RelayPreview.module.css';

const steps = [
  { name: 'Webhook', icon: Zap, color: '#7941ef' },
  { name: 'AI Generate', icon: Sparkles, color: '#3945ea' },
  { name: 'Approval Gate', icon: UserRoundCheck, color: '#e66b07' },
  { name: 'Send Email', icon: Send, color: '#0b9e48' },
];

export function RelayPreview() {
  return (
    <div
      role="img"
      aria-label="Illustrated Relay workflow. A webhook triggers an AI draft, then a person approves it before the email is sent."
      className={styles.scene}
    >
      <div className={styles.editor} aria-hidden="true">
        <div className={styles.bar}>
          <span className={styles.lights} />
          Relay
          <Play />
          <CloudUpload />
          <span className={styles.publish}>Publish</span>
        </div>
        <div className={styles.canvas}>
          <div className={styles.tools}>
            <Plus /><MousePointer2 /><Layers /><Settings2 />
          </div>
          {steps.map(({ name, icon: Icon, color }, index) => (
            <div className={styles.step} key={name}>
              <Icon color={color} />
              {name}
              {index !== steps.length - 1 && (
                <svg className={styles.edge} viewBox="0 0 40 24" fill="none" stroke="currentColor">
                  <path d="M0 19C20 19 20 5 38 5m-4-3 4 3-4 3" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
