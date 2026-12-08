import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { FALLBACK_PROFILE } from "@/lib/data";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar initials="SK" resumeUrl={FALLBACK_PROFILE.resumeUrl} />
      <main id="main-content" className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-16 sm:px-6">
        <div className="bento-tile w-full text-center">
          <p className="mono-label text-[#4F46E5] dark:text-[#A5B4FC]">Error 404</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5]">
            Page not found
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6B6B6B] dark:text-[#A1A1AA]">
            The page or project you&apos;re looking for doesn&apos;t exist or hasn&apos;t been
            published yet.
          </p>
          <div className="mt-6">
            <Link href="/" className="btn-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to portfolio</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer name={FALLBACK_PROFILE.name} />
    </div>
  );
}
