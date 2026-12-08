export function ProjectGridSkeleton() {
  return (
    <div
      aria-label="Loading projects"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5"
    >
      {[0, 1].map((idx) => (
        <div
          key={`featured-skel-${idx}`}
          className="bento-tile sm:col-span-2 animate-pulse space-y-4"
        >
          <div className="h-48 w-full rounded-2xl bg-[#E8E8E4]/70 dark:bg-[#26262A]" />
          <div className="h-6 w-2/3 rounded-lg bg-[#E8E8E4]/80 dark:bg-[#26262A]" />
          <div className="h-4 w-full rounded-lg bg-[#E8E8E4]/60 dark:bg-[#26262A]" />
          <div className="flex gap-2">
            <div className="h-6 w-16 rounded-full bg-[#E8E8E4]/70 dark:bg-[#26262A]" />
            <div className="h-6 w-20 rounded-full bg-[#E8E8E4]/70 dark:bg-[#26262A]" />
          </div>
        </div>
      ))}
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={`card-skel-${idx}`}
          className="bento-tile animate-pulse space-y-4"
        >
          <div className="h-36 w-full rounded-2xl bg-[#E8E8E4]/70 dark:bg-[#26262A]" />
          <div className="h-5 w-3/4 rounded-lg bg-[#E8E8E4]/80 dark:bg-[#26262A]" />
          <div className="h-4 w-full rounded-lg bg-[#E8E8E4]/60 dark:bg-[#26262A]" />
        </div>
      ))}
    </div>
  );
}
