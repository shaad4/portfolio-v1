import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ProjectDetail } from '@/components/sections/ProjectDetail';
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
    description,
    openGraph: { title, description, type: 'article', images: ['/kerala.webp'] },
    twitter: { title, description, card: 'summary_large_image', images: ['/kerala.webp'] },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const project = getProject((await params).slug);
  return (
    <div data-route-content="" className="mx-auto max-w-2xl px-3 pt-3 pb-10 sm:pt-8">
      <nav aria-label="Portfolio" className="mb-4 flex items-center justify-between px-2 text-sm font-medium">
        <Link href={project.listOnly ? '/' : `/#project-${project.id}`} className="flex min-h-11 items-center gap-2 hover:underline">
          <ArrowLeft size={16} /> {portfolioData.name}
        </Link>
        <a href={portfolioData.resumeUrl} className="flex min-h-11 items-center gap-1 hover:underline">
          Résumé <ArrowUpRight size={16} />
        </a>
      </nav>
      <main>
        <ProjectDetail project={project} />
      </main>
    </div>
  );
}
