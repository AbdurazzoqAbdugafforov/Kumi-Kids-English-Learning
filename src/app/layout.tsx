import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { DisplayModeProvider } from "@/components/providers/DisplayModeProvider";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KUMI KIDS — English Learning",
    template: "%s | KUMI KIDS",
  },
  description:
    "KUMI KIDS is a gamified English learning platform for kids. Earn XP, beat challenges, and grow every day!",
  keywords: ["english learning", "kids", "education", "language", "games"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFD93D",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className={`${nunito.className} min-h-screen bg-kumi-bg`}>
        <AuthProvider>
          <DisplayModeProvider>{children}</DisplayModeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
