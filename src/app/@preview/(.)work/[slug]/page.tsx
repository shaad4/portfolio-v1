import { notFound } from 'next/navigation';
import { ProjectDetail } from '@/components/sections/ProjectDetail';
import { ProjectDialog } from '@/components/ui/ProjectDialog';
import { projects } from '@/data/portfolioData';

export default async function Preview({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.id === slug);
  if (!project) notFound();

  return (
    <ProjectDialog>
      <ProjectDetail project={project} preview />
    </ProjectDialog>
  );
}
