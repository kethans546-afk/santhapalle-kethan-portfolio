import { ArrowUp } from "lucide-react";
import Link from "next/link";

interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#E8E8E4] bg-white/60 dark:border-[#26262A] dark:bg-[#151517]/40">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-[#6B6B6B] sm:flex-row sm:items-center sm:px-6 dark:text-[#A1A1AA]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            &copy; {new Date().getFullYear()} {name}.
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span>Built with Next.js, Postgres, and Vercel.</span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/admin"
            className="font-mono text-xs uppercase tracking-wider text-[#6B6B6B] transition-colors hover:text-[#4F46E5] dark:text-[#A1A1AA] dark:hover:text-[#A5B4FC]"
          >
            Admin
          </Link>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E4] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-[#26262A] dark:bg-[#151517] dark:text-[#F4F4F5] dark:hover:border-[#818CF8]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
