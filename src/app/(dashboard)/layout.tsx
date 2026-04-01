import type { Metadata } from "next";
import { DashboardNav } from "@/components/dashboard/DashboardNav";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s | KUMI KIDS",
  },
  ...buildPageMetadata({
    title: "Student Dashboard",
    pathname: "/dashboard",
    noIndex: true,
    description:
      "Private learning dashboard for KUMI KIDS students and administrators.",
  }),
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-kumi-bg overflow-x-hidden">
      <DashboardNav />
      {/* Main content offset for sidebar */}
      <main className="lg:pl-64 pt-16 lg:pt-0 min-h-screen pb-24 lg:pb-0">
        <div className="max-w-6xl mx-auto px-3 py-5 sm:px-6 sm:py-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
