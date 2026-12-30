import type { Project } from '@/types';
import { GrovenDashboard } from './GrovenDashboard';
import { HiredPreview } from './HiredPreview';
import { LoopPreview } from './LoopPreview';
import { MetupsPreview } from './MetupsPreview';
import { RelayPreview } from './RelayPreview';
import { ShoeversePreview } from './ShoeversePreview';
import styles from './ProjectVisual.module.css';

const previews = {
  hired: HiredPreview,
  loop: LoopPreview,
  metups: MetupsPreview,
  relay: RelayPreview,
  shoeverse: ShoeversePreview,
};

export function ProjectVisual({ kind }: { kind: Project['id'] }) {
  if (kind === 'groven') {
    return (
      <div className={styles.groven}>
        <div className={styles.dashboard}><GrovenDashboard /></div>
      </div>
    );
  }

  const Preview = previews[kind];
  return <Preview />;
}
