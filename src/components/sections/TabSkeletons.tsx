import about from './About.module.css';
import stack from './Stack.module.css';
import styles from './TabSkeletons.module.css';

// Keep the full skills catalogue in the lazy tab chunk.
const groupSizes = [9, 6, 9, 7, 9];

export function StackSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading skills…</span>
      <div className={stack.stack} aria-hidden="true">
        <header>
          <span className={`skeleton ${styles.title}`} />
          <span className={`skeleton ${styles.filter}`} />
        </header>
        <div className={`${stack.hint} ${styles.hint}`}><span className="skeleton" /></div>
        {groupSizes.map((size, index) => (
          <div key={index} className={stack.group}>
            <span className={`skeleton ${styles.groupTitle}`} />
            <ul>
              {Array.from({ length: size }, (_, i) => (
                <li className={styles.tool} key={i}>
                  <span className="skeleton" />
                  <span className="skeleton" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Paragraph({ lines }: { lines: number }) {
  return (
    <p className={styles.paragraph}>
      {Array.from({ length: lines }, (_, i) => <span className="skeleton" key={i} />)}
    </p>
  );
}

export function AboutSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading biography…</span>
      <div className={`${about.about} ${styles.copy}`} aria-hidden="true">
        <div className={`${about.intro} ${styles.copy}`}>
          <div className={`${about.photo} ${styles.photo}`}>
            <span className="skeleton" />
            <span className="skeleton" />
          </div>
          <span className={`skeleton ${styles.name}`} />
          <Paragraph lines={7} />
        </div>
        <Paragraph lines={6} />
        <Paragraph lines={7} />
        <span className={`skeleton ${styles.subtitle}`} />
        <ul className={about.history}>
          {[4, 4, 2].map((count, i) => (
            <li key={i}>
              <span className={`skeleton ${styles.mark}`} />
              <div><Paragraph lines={count} /></div>
            </li>
          ))}
        </ul>
        <span className={`skeleton ${styles.subtitle}`} />
        <Paragraph lines={7} />
        <Paragraph lines={4} />
        <Paragraph lines={2} />
        <div className={`${about.contact} ${styles.links}`}>
          <span className={`skeleton ${styles.title}`} />
          <span className={`skeleton ${styles.title}`} />
        </div>
      </div>
    </div>
  );
}
