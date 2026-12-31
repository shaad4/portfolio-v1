import { ProjectSkeleton } from '@/components/sections/ProjectSkeleton';

export default function LoadingProject() {
  return (
    <div data-route-skeleton="" className="mx-auto max-w-2xl px-3 pt-3 pb-10 sm:pt-8">
      <div className="mb-4 flex h-11 items-center justify-between px-2" aria-hidden="true">
        <span className="skeleton h-3.5 w-36" />
        <span className="skeleton h-3.5 w-16" />
      </div>
      <ProjectSkeleton />
    </div>
  );
}
