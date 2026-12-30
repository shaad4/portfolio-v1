import styles from './ProjectDetail.module.css';

export function ProjectSkeleton({ preview = false }: { preview?: boolean }) {
  return (
    <div role="status" className={styles.detail}>
      <span className="sr-only" id="project-title">Loading project</span>
      <div aria-hidden="true">
        <div className={`skeleton ${styles.visual} w-full aspect-[1.55] min-h-64`} />
        <div className={styles.body}>
          <div className={styles.header}>
            <span className="skeleton h-6 w-[30%] max-w-32" />
            <div className={styles.actions}>
              <span className="skeleton h-10 w-16 rounded-lg" />
              <span className="skeleton h-10 w-16 rounded-lg" />
            </div>
          </div>
          <div className="mt-4 grid gap-3">
            <span className="skeleton h-3.5 w-[98%]" />
            <span className="skeleton h-3.5 w-[92%]" />
            <span className="skeleton h-3.5 w-3/4" />
            <span className="skeleton h-3.5 w-1/2 sm:hidden" />
          </div>
          <div className={`${styles.tags} py-1`}>
            {[12, 15, 19, 10].map(width => (
              <span className="skeleton h-3" key={width} style={{ width: width + '%' }} />
            ))}
          </div>
          <div className="flex h-12 items-center justify-between border-t border-[var(--border-main)]">
            <span className="skeleton h-3.5 w-36" />
            <span className="skeleton size-4" />
          </div>
          {!preview && [0, 1].map(index => (
            <div className="mt-5 grid gap-2.5" key={index}>
              <span className="skeleton h-3.5 w-2/5" />
              <span className="skeleton h-3" />
              <span className="skeleton h-3 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
