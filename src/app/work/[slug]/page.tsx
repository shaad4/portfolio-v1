import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Footer } from '@/components/sections/Footer';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import { portfolioData, projects } from '@/data/portfolioData';

type WorkPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

function getProject(slug: string) {
  const project = projects.find(({ id }) => id === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  const title = `${project.title} — ${portfolioData.name}`;
  const description = project.description;
  return {
    title,
    description,
    openGraph: { title, description, type: 'article', images: ['/kerala.webp'] },
    twitter: { title, description, card: 'summary_large_image', images: ['/kerala.webp'] },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const project = getProject((await params).slug);
  const { id, title, description, liveUrl, githubUrl, tags, notes } = project;

  return (
    <div id="top" className="mx-auto max-w-3xl px-5 py-8 tracking-[-.02em] sm:py-12">
      <nav aria-label="Portfolio" className="mb-10 flex items-center justify-between text-sm font-medium">
        <Link href={`/#project-${id}`} className="flex min-h-11 items-center gap-2 hover:underline">
          <ArrowLeft size={17} /> Selected work
        </Link>
        <a href={portfolioData.resumeUrl} className="flex min-h-11 items-center gap-1 hover:underline">
          Résumé <ArrowUpRight size={16} />
        </a>
      </nav>
      <main>
        <p className="text-sm text-(--secondary)">{portfolioData.name} / {portfolioData.title}</p>
        <h1 className="mt-3 mb-4 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="max-w-prose text-lg leading-relaxed text-(--secondary)">{description}</p>
        <div className="my-4 flex flex-wrap gap-x-6 font-medium">
          {liveUrl && <a href={liveUrl} className="flex min-h-11 items-center gap-1 hover:underline">Live site <ArrowUpRight size={17} /></a>}
          {githubUrl && <a href={githubUrl} className="flex min-h-11 items-center gap-1 hover:underline">Source code <ArrowUpRight size={17} /></a>}
          {!liveUrl && !githubUrl && (
            <a href={`${portfolioData.resumeUrl}#page=2`} className="flex min-h-11 items-center gap-1 hover:underline">
              Read in résumé <ArrowUpRight size={17} />
            </a>
          )}
        </div>
        <div className="overflow-hidden rounded-2xl">
          <ProjectVisual kind={id} />
        </div>
        {notes.map(({ heading, body }) => (
          <section className="mt-10 max-w-prose" key={heading}>
            <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
            <p className="mt-2 text-[1.0625rem] leading-relaxed text-(--secondary)">{body}</p>
          </section>
        ))}
        <p className="mt-10 border-t border-(--border-main) pt-5 text-sm leading-7 text-(--secondary)">
          {tags.join('  ·  ')}
        </p>
      </main>
      <Footer />
    </div>
  );
}
