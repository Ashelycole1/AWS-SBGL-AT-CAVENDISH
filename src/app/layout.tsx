import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { themeScript } from "@/components/ThemeToggle";
import { site } from "@/data/site";
import "./globals.css";

// Self-hosted (OFL-1.1, see src/fonts) so builds never depend on reaching Google Fonts.
const bricolage = localFont({
  variable: "--font-bricolage",
  display: "swap",
  src: "../fonts/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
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
    { media: "(prefers-color-scheme: light)", color: "#21164a" },
    { media: "(prefers-color-scheme: dark)", color: "#100c22" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" id="top" className={`${bricolage.variable} antialiased`} suppressHydrationWarning>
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
