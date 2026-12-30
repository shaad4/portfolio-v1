import { GithubIcon } from '@/components/ui/GithubIcon';
import styles from './GithubGraph.module.css';

export function ActivitySkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading GitHub activity</span>
      <div aria-hidden="true">
        <div className={styles.heading}>
          <div className={styles.pendingTotal}><GithubIcon size={18} /><span className="skeleton" /></div>
          <div className={styles.pendingViews}><span className="skeleton" /><span className="skeleton" /></div>
        </div>
        <div className={styles.plot}>
          <div className={styles.pendingWeek}>
            <span className="skeleton" />
            <span className="skeleton" />
          </div>
          <div className={`skeleton ${styles.pendingRidge}`} />
        </div>
        <div className={styles.pendingMonths}>
          {Array.from({ length: 12 }, (_, i) => <span key={i} className="skeleton" />)}
        </div>
      </div>
    </div>
  );
}
