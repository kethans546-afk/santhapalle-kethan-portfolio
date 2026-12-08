export default function ProjectDetailLoading() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
      <div className="bento-tile h-44 animate-pulse bg-[#E8E8E4]/50 dark:bg-[#151517]" />
      <div className="bento-tile h-80 animate-pulse bg-[#E8E8E4]/50 dark:bg-[#151517]" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="bento-tile h-40 animate-pulse bg-[#E8E8E4]/50 dark:bg-[#151517]" />
        <div className="bento-tile h-40 animate-pulse bg-[#E8E8E4]/50 dark:bg-[#151517]" />
      </div>
    </div>
  );
}
