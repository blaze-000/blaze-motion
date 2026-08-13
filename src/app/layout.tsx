import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeProvider } from "@/components/site/theme-provider";
import { MotionProvider } from "@/lib/motion";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "blaze-motion — animation that does not change your markup",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Motion presets as plain objects you spread onto the elements you already wrote. No wrapper components, no extra DOM nodes, installed into your own repo with one command.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // `dark` stays in the SSR markup so a JS-less client still gets the default theme;
    // next-themes rewrites the class before paint, which is what suppressHydrationWarning covers.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Link
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-background focus:px-3 focus:py-2 focus:text-sm"
        >
          Skip to content
        </Link>
        <ThemeProvider>
          <MotionProvider>
            <SiteHeader />
            <main id="main" className="flex flex-1 flex-col">
              {children}
            </main>
            <SiteFooter />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
