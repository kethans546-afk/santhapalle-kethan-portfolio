"use client";

import { Download, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTheme } from "@/components/theme-provider";

interface NavbarProps {
  initials: string;
  resumeUrl: string;
}

const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar({ initials, resumeUrl }: NavbarProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E8E4]/80 bg-[#F7F7F5]/85 backdrop-blur-md dark:border-[#26262A]/80 dark:bg-[#0B0B0C]/85">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6"
      >
        <Link
          href="/"
          aria-label="Home"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E8E4] bg-white font-mono text-sm font-bold tracking-wider text-[#111111] shadow-bento transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-[#26262A] dark:bg-[#151517] dark:text-[#F4F4F5] dark:hover:border-[#818CF8] dark:hover:text-[#A5B4FC]"
        >
          {initials}
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-[#6B6B6B] transition-colors hover:bg-white hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:bg-[#151517] dark:hover:text-[#F4F4F5]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E8E4] bg-white text-[#111111] transition-colors hover:border-[#D0D0C8] dark:border-[#26262A] dark:bg-[#151517] dark:text-[#F4F4F5] dark:hover:border-[#3A3A40]"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={resumeUrl}
            download
            className="hidden items-center gap-2 rounded-full bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E8E4] bg-white text-[#111111] md:hidden dark:border-[#26262A] dark:bg-[#151517] dark:text-[#F4F4F5]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-[#E8E8E4] bg-[#F7F7F5] px-4 py-4 md:hidden dark:border-[#26262A] dark:bg-[#0B0B0C]">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#111111] hover:bg-white dark:text-[#F4F4F5] dark:hover:bg-[#151517]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={resumeUrl}
              download
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
