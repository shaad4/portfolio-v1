import { ArrowUpRight, Code2, Plus } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { Project } from '@/types';
import { ProjectVisual } from '@/components/ui/ProjectVisual';

function ProjectCard({ project }: { project: Project }) {
  const destination = project.liveUrl || project.githubUrl;
  const labels = { relay: '01 / AUTOMATION', groven: '02 / SAAS', hired: '03 / OPERATIONS', metups: '04 / DISTRIBUTED SYSTEMS', shoeverse: '05 / COMMERCE' };
  return (
    <article className="project-card" id={`project-${project.id}`}>
      <div className="project-art">
        <span className="project-index eyebrow">{labels[project.kind]}</span>
        <ProjectVisual kind={project.kind} />
        {project.id === 'relay' && <span className="project-release"><span className="status-dot" /> Completed & deployed</span>}
      </div>
      <div className="project-body">
        <div className="project-heading">
          <h3>{destination ? <a href={destination} target="_blank" rel="noopener noreferrer">{project.title}<ArrowUpRight size={19} /></a> : project.title}</h3>
          {!destination && <span className="eyebrow">Team project</span>}
        </div>
        <p className="project-description">{project.description}</p>
        {project.highlight && <p className="project-highlight"><span aria-hidden="true">✧</span>{project.highlight}</p>}
        <p className="project-stack">{project.tags.join(' · ')}</p>
        <div className="project-links">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} live site`}>Live site <ArrowUpRight size={13} /></a>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code`}><Code2 size={14} /> Source <ArrowUpRight size={13} /></a>}
          {!destination && <a href={portfolioData.resumeUrl} target="_blank" rel="noopener noreferrer">Read in résumé <ArrowUpRight size={13} /></a>}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const selected = portfolioData.projects.slice(0, 4);
  const earlier = portfolioData.projects.slice(4);
  return (
    <section id="projects" className="work-section py-16 px-4 sm:px-8 md:px-10 max-w-[1760px] mx-auto border-t border-neutral-200 dark:border-neutral-800" aria-labelledby="work-heading">
      <div className="flex items-center justify-between gap-4 mb-4"><h2 id="work-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-[#37352f] dark:text-white">Selected work</h2><span className="eyebrow">{String(selected.length).padStart(2, '0')} projects</span></div>
      <p className="text-sm sm:text-base text-[#787774] dark:text-neutral-400 leading-relaxed mb-10">AI workflows, useful platforms, and the systems that make them work.</p>
      <div className="project-grid">{selected.map(project => <ProjectCard key={project.id} project={project} />)}</div>
      {earlier.length > 0 && (
        <details className="earlier-work">
          <summary><span>Earlier explorations <span className="eyebrow">{String(earlier.length).padStart(2, '0')}</span></span><Plus size={16} /></summary>
          <div className="project-grid">{earlier.map(project => <ProjectCard key={project.id} project={project} />)}</div>
        </details>
      )}
      <a className="text-link work-github" href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer">More on GitHub <ArrowUpRight size={14} /></a>
    </section>
  );
}
