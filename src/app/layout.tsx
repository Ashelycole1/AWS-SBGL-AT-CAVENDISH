import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { themeScript } from "@/components/ThemeToggle";
import { site } from "@/data/site";
import "./globals.css";

// Self-hosted (OFL-1.1, see src/fonts): the reference's families, no Google Fonts fetch at build.
const sansFlex = localFont({
  variable: "--font-sans-flex",
  display: "swap",
  src: "../fonts/google-sans-flex-latin-wght-normal.woff2",
  weight: "1 1000",
});

const sansCode = localFont({
  variable: "--font-sans-code",
  display: "swap",
  src: "../fonts/google-sans-code-latin-wght-normal.woff2",
  weight: "300 800",
});

export const metadata: Metadata = {
  title: {
    default: `${site.shortName} · ${site.university}`,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.shortName,
  openGraph: {
    title: `${site.name} · ${site.university}`,
    description: site.description,
    type: "website",
    locale: "en_UG",
    siteName: site.shortName,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { color: "#000000" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" id="top" className={`${sansFlex.variable} ${sansCode.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
