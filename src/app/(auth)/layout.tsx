import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/utils/seo";

export const metadata: Metadata = {
  title: {
    default: "Account",
    template: "%s | KUMI KIDS",
  },
  ...buildPageMetadata({
    title: "Account",
    pathname: "/login",
    noIndex: true,
    description: "Secure account access for KUMI KIDS learners and parents.",
  }),
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-kumi-yellow/30 via-kumi-bg to-kumi-blue/20 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-kumi-blue/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-kumi-yellow/20 blur-3xl" />
      <div className="w-full max-w-md animate-slide-up relative z-10">
        {children}
      </div>
    </div>
  );
}
