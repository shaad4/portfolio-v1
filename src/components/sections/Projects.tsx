import { LinkIcon } from '@/components/ui/LinkIcon';
import { SkeletonImage } from '@/components/ui/SkeletonImage';
import Link from 'next/link';
import { ArrowRight, MoveUpRight } from 'lucide-react';
import { projects } from '@/data/portfolioData';
import { Cover } from '@/components/ui/Cover';
import styles from './Projects.module.css';

export function Projects({ list = false, onAbout }: { list?: boolean; onAbout?: () => void }) {
  const visible = list ? projects : projects.filter(project => !project.listOnly);
  return (
    <section aria-label="Selected work" className={list ? styles.list : styles.gallery}>
      {visible.map(({ id, title, highlight, category, liveUrl, githubUrl }) => (
        <article data-blueprint="card" id={`project-${id}`} className={styles.project} key={id}>
          <Link className={styles.open} href={`/work/${id}`} scroll={false}>
            <div className={styles.cover}><Cover id={id} compact={list} /></div>
            <div className={styles.caption}>
              <h2>{title}</h2>
              <p>{list ? highlight : category}</p>
              <MoveUpRight className={styles.arrow} size={15} />
            </div>
          </Link>
          {list && (
            <div className={styles.links}>
              {liveUrl && <a aria-label={`Live site for ${title}`} href={liveUrl}>Live <LinkIcon kind="web" /></a>}
              {githubUrl && <a aria-label={`Code for ${title}`} href={githubUrl}>Code <LinkIcon kind="github" /></a>}
            </div>
          )}
        </article>
      ))}
      {!list && onAbout && (
        <button type="button" data-blueprint="card" onClick={onAbout} className={styles.postcard}>
          <span className={styles.photo}>
            <SkeletonImage src="/kerala.webp" alt="" width={1152} height={576} sizes="192px" />
            <span>Kerala, India</span>
          </span>
          <span className={styles.postmark} aria-hidden="true">IN · KL</span>
          <span className={styles.invite}>About me <ArrowRight size={15} /></span>
        </button>
      )}
    </section>
  );
}
