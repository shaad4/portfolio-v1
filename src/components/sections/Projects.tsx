import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import type { Project } from '@/types';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import styles from './Projects.module.css';

function ProjectCard({ project }: { project: Project }) {
  const { id, kind, title, liveUrl, githubUrl, highlight } = project;
  const url = liveUrl ?? githubUrl ?? `${portfolioData.resumeUrl}#page=2`;

  return (
    <article className={styles.project} id={`project-${id}`}>
      <a href={url} className={styles.cover} aria-label={`View ${title}`}>
        <ProjectVisual kind={kind} />
      </a>
      <div className={styles.caption}>
        <h3><a href={url}>{title} <ArrowUpRight size="0.85em" /></a></h3>
        {liveUrl && <a href={liveUrl} aria-label={`Visit ${title} live site`}>Live <ArrowUpRight size={16} /></a>}
        {githubUrl && <a href={githubUrl} aria-label={`View ${title} source code`}>Code <ArrowUpRight size={16} /></a>}
      </div>
      <p>{highlight}</p>
    </article>
  );
}

export function Projects() {
  const { projects } = portfolioData;
  return (
    <section id="projects" aria-labelledby="work-heading">
      <div className={styles.heading}>
        <h2 id="work-heading">Selected work</h2>
        <a href="#about">About <ArrowUpRight size={17} /></a>
      </div>
      <div className={styles.grid}>
        {projects.slice(0, 3).map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      <div className={styles.more}>
        <h2>More work</h2>
        {projects.slice(3).map(project => (
          <a key={project.id} id={`project-${project.id}`} href={project.githubUrl}>
            <strong>{project.title}</strong>
            <span>{project.highlight}</span>
            <ArrowUpRight size={18} />
          </a>
        ))}
      </div>
    </section>
  );
}
