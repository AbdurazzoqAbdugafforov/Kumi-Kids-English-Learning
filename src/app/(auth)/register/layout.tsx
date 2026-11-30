import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/utils/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Register",
    pathname: "/register",
    description:
      "Create your KUMI KIDS account and start learning English with fun daily activities.",
    noIndex: true,
  }),
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
