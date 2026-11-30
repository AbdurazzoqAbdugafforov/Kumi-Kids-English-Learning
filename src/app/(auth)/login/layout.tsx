import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/utils/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Login",
    pathname: "/login",
    description: "Sign in to continue your KUMI KIDS English learning journey.",
    noIndex: true,
  }),
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
