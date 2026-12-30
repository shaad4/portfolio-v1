'use client';

import { useState } from 'react';
import { SkeletonImage } from '@/components/ui/SkeletonImage';
import Link from 'next/link';
import {
  ArrowUpRight, Binary, BookOpenText, Bot, Cable, ChevronDown, Cloud, CreditCard, Database, Server, SlidersHorizontal,
  Sparkles, Workflow, Zap, type LucideIcon,
} from 'lucide-react';
import { groups, type Skill } from '@/data/stack';
import { projects } from '@/data/portfolioData';
import styles from './Stack.module.css';

const symbols: Record<string, LucideIcon> = {
  workflow: Workflow, motion: Zap, bot: Bot, sparkles: Sparkles,
  retrieval: BookOpenText, vector: Binary, socket: Cable, cloud: Cloud, sqlalchemy: Database,
  payment: CreditCard, drf: Server,
};

function SkillMark({ icon }: { icon: string }) {
  const Symbol = symbols[icon];
  return Symbol
    ? <Symbol aria-hidden="true" size={20} strokeWidth={1.8} />
    : <SkeletonImage src={`/skills/${icon}.svg`} alt="" width={20} height={20} data-mark={icon} />;
}

export function Stack() {
  const [filter, setFilter] = useState('');
  const [selected, setSelected] = useState<Skill | null>(null);
  const project = projects.find(item => item.id === filter);

  return (
    <section className={styles.stack} aria-labelledby="toolkit">
      <header>
        <h2 id="toolkit">My toolkit</h2>
        <label className={styles.filter}>
          <SlidersHorizontal size={14} aria-hidden="true" />
          <select aria-label="Filter skills by project" value={filter} onChange={event => {
            setSelected(null);
            setFilter(event.target.value);
          }}>
            <option value="">All projects</option>
            {projects.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </label>
      </header>
      <p className={styles.hint} aria-live="polite">
        {project ? (
          <Link href={`/work/${project.id}`} scroll={false}>
            {project.title} · {project.highlight} <ArrowUpRight size={14} />
          </Link>
        ) : 'Pick a tool to see how I used it.'}
      </p>
      <div key={filter}>
        {groups.map(({ title, tools }, index) => {
          const visible = project ? tools.filter(tool => tool.examples[project.id]) : tools;
          if (!visible.length) return null;
          return (
            <section className={styles.group} key={title}>
              <h3>{title}</h3>
              <ul>
                {visible.map(tool => (
                  <li key={tool.name}>
                    <button type="button" aria-expanded={selected === tool}
                      aria-controls={selected === tool ? `uses-${index}` : undefined}
                      onClick={() => setSelected(selected === tool ? null : tool)}>
                      <SkillMark icon={tool.icon} />
                      <span>{tool.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {selected && visible.includes(selected) && (
                <div className={styles.examples} id={`uses-${index}`} key={selected.name} aria-live="polite">
                  {projects.map(({ title, id }) => {
                    const example = selected.examples[id];
                    if (!example || (project && id !== project.id)) return null;
                    return (
                      <Link key={id} href={`/work/${id}`} scroll={false}>
                        <strong>{title} <ArrowUpRight size={13} /></strong>
                        <span>{example}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
