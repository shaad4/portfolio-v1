import { LinkIcon } from '@/components/ui/LinkIcon';
import { Plus } from 'lucide-react';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { portfolioData } from '@/data/portfolioData';
import type { Project } from '@/types';
import styles from './ProjectDetail.module.css';

export function ProjectDetail({ project, preview = false }: { project: Project; preview?: boolean }) {
  const { id, title, description, tags, liveUrl, githubUrl, notes } = project;
  const Heading = preview ? 'h2' : 'h1';
  const NoteHeading = preview ? 'h3' : 'h2';

  return (
    <article className={styles.detail}>
      <div className={styles.visual}><ProjectVisual kind={id} /></div>
      <div className={styles.body}>
        <header className={styles.header}>
          <Heading id="project-title">{title}</Heading>
          <div className={styles.actions}>
            {githubUrl && (
              <a href={githubUrl} target="_blank" rel="noopener">
                <GithubIcon /> Code
              </a>
            )}
            {liveUrl && (
              <a className={styles.visit} href={liveUrl} target="_blank" rel="noopener">
                Visit <LinkIcon kind="web" />
              </a>
            )}
            {!liveUrl && !githubUrl && (
              <a href={portfolioData.resumeUrl + '#page=2'} target="_blank" rel="noopener">
                View in résumé <LinkIcon kind="resume" />
              </a>
            )}
          </div>
        </header>
        <p>{description}</p>
        <ul className={styles.tags} aria-label="Tools used">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <details open={!preview}>
          <summary>Engineering notes <Plus size={17} /></summary>
          {notes.map(({ heading, body }) => (
            <section key={heading}>
              <NoteHeading>{heading}</NoteHeading>
              <p>{body}</p>
            </section>
          ))}
        </details>
      </div>
    </article>
  );
}
