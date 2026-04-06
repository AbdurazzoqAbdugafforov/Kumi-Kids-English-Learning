import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { DisplayModeProvider } from "@/components/providers/DisplayModeProvider";
import { buildPageMetadata, getSiteUrl, seoDefaults } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: seoDefaults.defaultTitle,
    template: "%s | KUMI KIDS",
  },
  ...buildPageMetadata({
    description: seoDefaults.defaultDescription,
    pathname: "/",
    keywords: [
      "english learning for kids",
      "kids english app",
      "gamified education",
      "vocabulary games",
      "kids quiz platform",
      "esl for children",
    ],
  }),
  applicationName: seoDefaults.siteName,
  appleWebApp: {
    capable: true,
    title: seoDefaults.siteName,
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  icons: {
    icon: [{ url: "/kumi-kids-logo.svg", type: "image/svg+xml" }],
    shortcut: ["/kumi-kids-logo.svg"],
    apple: [{ url: "/kumi-kids-logo.svg" }],
  },
  manifest: "/manifest.webmanifest",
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
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: seoDefaults.siteName,
    url: getSiteUrl().toString(),
    logo: `${getSiteUrl().toString()}kumi-kids-logo.svg`,
  };

  return (
    <html lang="en" className={nunito.variable}>
      <body className={`${nunito.className} min-h-screen bg-kumi-bg`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <AuthProvider>
          <DisplayModeProvider>{children}</DisplayModeProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
