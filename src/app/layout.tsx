import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { withBasePath } from "@/lib/paths";

const siteOrigin = (() => {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;
  if (!envUrl) return undefined;
  return envUrl.startsWith("http") ? new URL(envUrl) : new URL(`https://${envUrl}`);
})();

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: `${PORTFOLIO_PROFILE.name} | ${PORTFOLIO_PROFILE.title}`,
  description:
    "Academic engineering portfolio of Vignesh D, B.E. Electronics and Communication Engineering undergraduate (2026–2030) at KPR Institute of Engineering and Technology, Coimbatore.",
  keywords: [
    "Vignesh D",
    "Electronics and Communication Engineering",
    "ECE Portfolio",
    "KPR Institute of Engineering and Technology",
    "KPRIET",
    "Coimbatore",
    "Hardware Prototyping",
    "Thermal Simulation",
    "Ansys 3D Conduction",
    "C Programming",
    "Smart Mobility",
  ],
  authors: [{ name: PORTFOLIO_PROFILE.name }],
  creator: PORTFOLIO_PROFILE.name,
  icons: {
    icon: [{ url: withBasePath("/favicon.svg"), type: "image/svg+xml" }],
    shortcut: withBasePath("/favicon.svg"),
  },
  openGraph: {
    title: `${PORTFOLIO_PROFILE.name} — Electronics & Communication Engineering Portfolio`,
    description: PORTFOLIO_PROFILE.heroIntro,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `${PORTFOLIO_PROFILE.name} — ECE Undergraduate Portfolio`,
    description: PORTFOLIO_PROFILE.heroIntro,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060a13",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-[#060a13] text-slate-200 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
