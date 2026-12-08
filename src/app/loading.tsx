import { ProjectGridSkeleton } from "@/components/project-grid-skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
        <div className="bento-tile sm:col-span-2 lg:row-span-2 h-72 animate-pulse bg-[#E8E8E4]/50 dark:bg-[#151517]" />
        <div className="bento-tile h-36 animate-pulse bg-[#E8E8E4]/50 dark:bg-[#151517]" />
        <div className="bento-tile h-36 animate-pulse bg-[#E8E8E4]/50 dark:bg-[#151517]" />
        <div className="bento-tile h-36 animate-pulse bg-[#E8E8E4]/50 dark:bg-[#151517]" />
        <div className="bento-tile h-36 animate-pulse bg-[#E8E8E4]/50 dark:bg-[#151517]" />
      </div>
      <ProjectGridSkeleton />
    </div>
  );
}
