import { ActivitySkeleton } from '@/components/sections/ActivitySkeleton';
import avatar from '@/components/sections/AvatarFacts.module.css';
import activity from '@/components/sections/GithubGraph.module.css';
import gallery from '@/components/sections/Projects.module.css';
import styles from './page.module.css';

export default function LoadingPortfolio() {
  return (
    <div data-route-skeleton="" className={styles.portfolio} role="status">
      <span className="sr-only">Loading portfolio</span>
      <div aria-hidden="true" className="relative">
        <div className={avatar.avatar}>
          <span className={`skeleton aspect-square ${avatar.trigger}`} />
        </div>
        <div className={styles.compactSkeleton}>
          <div className="absolute -top-14 right-0 flex gap-6 py-2">
            <span className="skeleton size-5 rounded-full" />
            <span className="skeleton size-5 rounded-full" />
          </div>
          <span className="skeleton w-2/3 h-6" />
          <span className="skeleton w-44 h-3.5 mt-3" />
          <div className="mt-5 flex gap-5">
            <span className="skeleton h-3 w-24" />
            <span className="skeleton h-3 w-20" />
          </div>
          <div className="mt-6 flex h-11 items-center gap-2">
            <span className="skeleton h-full w-[38%] rounded-xl" />
            <span className="skeleton h-full w-[28%] rounded-xl" />
            <span className="skeleton size-5 ml-auto" />
            <span className="skeleton size-5 ml-3 rounded-full" />
          </div>
        </div>
        <div className={styles.fullSkeleton}>
          <div className="grid gap-3 pt-1">
            <span className="skeleton h-5 w-44" />
            <span className="skeleton h-3.5 w-40" />
          </div>
          <div className="mt-6 grid gap-3">
            <span className="skeleton h-3.5 w-[93%]" />
            <span className="skeleton h-3.5 w-2/3" />
            <span className="skeleton mt-4 h-3.5" />
            <span className="skeleton h-3.5 w-[94%]" />
            <span className="skeleton h-3.5 w-[73%]" />
          </div>
          <div className="mt-7 flex items-center gap-5">
            <span className="skeleton h-10 w-36 rounded-lg" />
            <span className="skeleton h-3 w-20" />
          </div>
          <div className="mt-8 flex flex-wrap gap-5 min-[56rem]:mt-14 min-[56rem]:flex-col">
            <span className="skeleton h-3.5 w-16" />
            <span className="skeleton order-last h-3.5 w-56 min-[56rem]:order-none" />
            <span className="skeleton h-3.5 w-16" />
            <span className="skeleton h-3.5 w-16" />
          </div>
        </div>
      </div>
      <div className={styles.content} aria-hidden="true">
        <div className={`${styles.tabs} ${styles.pendingTabs} h-10 items-center`}>
          {[16, 19, 16, 17].map((width, i) => (
            <span key={i} className={i ? 'skeleton mx-2 h-4' : 'skeleton h-9 rounded-lg'} style={{ width: width + '%' }} />
          ))}
        </div>
        <div className={gallery.gallery}>
          {Array.from({ length: 5 }, (_, i) => (
            <div className={gallery.project} key={i}><span className="skeleton h-full rounded-xl" /></div>
          ))}
          <span className="skeleton col-start-2 row-start-5 rounded-xl" />
        </div>
        <div className={activity.activity}><ActivitySkeleton /></div>
      </div>
    </div>
  );
}
