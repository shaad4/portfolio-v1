import Image from 'next/image';
import { GrovenDashboard } from './GrovenDashboard';
import type { Project } from '@/types';
import { LoopPreview } from './LoopPreview';
import { RelayPreview } from './RelayPreview';
import styles from './ProjectVisual.module.css';

export function ProjectVisual({ kind }: { kind: Project['id'] }) {
  if (kind === 'relay') return <RelayPreview />;
  if (kind === 'loop') return <LoopPreview />;
  if (kind === 'metups') {
    return <Image src="/projects/metups.png" alt="Meetup search and upcoming events in MetUps" width={1777} height={885} sizes="(max-width: 768px) 100vw, 740px" />;
  }

  if (kind === 'groven') {
    return (
      <div className={styles.groven}>
        <div className={styles.dashboard}><GrovenDashboard /></div>
      </div>
    );
  }

  return (
    <Image
      className={styles.route}
      src="/projects/hired.webp"
      width={1200}
      height={800}
      sizes="(min-width: 42rem) 640px, 96vw"
      alt="Illustrated HireD trip route between two stops"
    />
  );
}
