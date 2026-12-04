import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree, Sora } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

// ⚠️ Ubah import ThemeProvider ke provider lokal buatan kita
import { ThemeProvider } from "@/components/providers/theme-provider"; 
import SessionProvider from "@/components/providers/session-provider";
import "./globals.css";

import { SidebarMenu } from "@/components/layout/sidebar-menu";
import { DesktopSidebar } from "@/components/layout/desktop-sidebar";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baseUrl = "https://fajarportfolio.my.id";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const description =
    locale === "en"
      ? "Portfolio of Fajar Ferdiansyah, a Full Stack Web Developer from Ciamis, Indonesia, working with Next.js, Laravel, TypeScript, and Tailwind CSS."
      : "Portofolio Fajar Ferdiansyah, Full Stack Web Developer asal Ciamis, Indonesia, dengan keahlian Next.js, Laravel, TypeScript, dan Tailwind CSS.";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: "Fajar Ferdiansyah | Full Stack Web Developer",
      template: "%s | Fajar Ferdiansyah",
    },
    description,
    keywords: [
      "Fajar Ferdiansyah",
      "Fajar Portfolio",
      "Full Stack Web Developer",
      "Web Developer Ciamis",
      "Next.js",
      "Laravel",
    ],
    
openGraph: {
  title: "Fajar Ferdiansyah | Full Stack Web Developer",
  description,
  url: `${baseUrl}/${locale}`,
  siteName: "Fajar Portfolio",
  locale: locale === "en" ? "en_US" : "id_ID",
  type: "website",
  images: [
    {
      url: `/${locale}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: "Fajar Ferdiansyah | Full Stack Web Developer",
    },
  ],
},
twitter: {
  card: "summary_large_image",
  title: "Fajar Ferdiansyah | Full Stack Web Developer",
  description,
  images: [`/${locale}/opengraph-image`],
},

  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${figtree.variable} ${sora.variable} ${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <SessionProvider>
          <NextIntlClientProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem={false}
            >
              {/* ========== MOBILE ========== */}
              <div className="lg:hidden">
                <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
                  <div className="flex items-center justify-between px-6 py-4">
                    <span className="text-lg font-semibold">
                      Fajar Ferdiansyah
                    </span>

                    <SidebarMenu />
                  </div>
                </header>

                <main>{children}</main>
              </div>

              {/* ========== DESKTOP ========== */}
              <div className="hidden lg:grid lg:grid-cols-[300px_1fr] min-h-screen">
                <DesktopSidebar />

                <main className="overflow-y-auto">{children}</main>
              </div>
            </ThemeProvider>
          </NextIntlClientProvider>
        </SessionProvider>
      </body>
    </html>
  );
}