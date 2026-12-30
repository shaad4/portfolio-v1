import Image from 'next/image';
import type { Project } from '@/types';
import { RelayPreview } from './RelayPreview';
import styles from './ProjectVisual.module.css';

export function ProjectVisual({ kind }: { kind: Project['id'] }) {
  if (kind === 'relay') return <RelayPreview />;
  if (kind === "metups" || kind === "shoeverse") {
    return <Image src={`/projects/${kind}.png`} alt="" width={1777} height={885} sizes="(max-width: 768px) 100vw, 740px" />;
  }

  if (kind === 'groven') {
    return (
      <div className={styles.groven}>
        <div className={styles.dashboard}>
          <Image
            src="/projects/groven.png"
            width={1777}
            height={885}
            sizes="(min-width: 56rem) 900px, 160vw"
            alt="Groven dashboard showing client requests, status and active projects"
          />
        </div>
      </div>
    );
  }

  return (
    <Image
      className={styles.route}
      src="/projects/hired.webp"
      width={1200}
      height={800}
      sizes="(min-width: 56rem) 400px, 90vw"
      alt="Illustrated HireD trip route between two stops"
    />
  );
}
