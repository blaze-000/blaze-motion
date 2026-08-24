import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import Link from "next/link";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeProvider } from "@/components/site/theme-provider";
import { MotionProvider } from "@/lib/motion";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "blaze-motion — animation that does not change your markup",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Motion presets as plain objects you spread onto the elements you already wrote. Every value lives in one config file you own, installed into your own repo with one command.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // No data-theme in the SSR markup: the light palette is the unattributed default,
    // so a JS-less client lands on it. The head script writes the attribute before the
    // first paint, which is the mismatch suppressHydrationWarning covers.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fredoka.variable} ${nunito.variable} h-full`}
    >
      <head>
        <script>{`(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`}</script>
      </head>
      <body className="flex min-h-full flex-col">
        <Link
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:shadow-card"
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
