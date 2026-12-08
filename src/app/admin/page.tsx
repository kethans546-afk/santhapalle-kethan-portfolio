import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin-dashboard";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { isAdminAuthenticated } from "@/lib/auth";
import { FALLBACK_PROFILE } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Project Manager",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar initials="SK" resumeUrl={FALLBACK_PROFILE.resumeUrl} />
      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 md:py-12">
        <AdminDashboard initialAuthenticated={authenticated} />
      </main>
      <Footer name={FALLBACK_PROFILE.name} />
    </div>
  );
}
