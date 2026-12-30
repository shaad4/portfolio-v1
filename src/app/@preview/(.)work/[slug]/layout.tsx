import { ProjectDialog } from '@/components/ui/ProjectDialog';

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return <ProjectDialog>{children}</ProjectDialog>;
}
