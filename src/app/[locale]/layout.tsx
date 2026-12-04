
import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree, Sora } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

import { ThemeProvider } from "@/components/providers/theme-provider";
import SessionProvider from "@/components/providers/session-provider";
import { SidebarMenu } from "@/components/layout/sidebar-menu";
import { DesktopSidebar } from "@/components/layout/desktop-sidebar";

import "./globals.css";

// ========================================
// FONTS
// ========================================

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

// ========================================
// WEBSITE CONFIGURATION
// ========================================

const baseUrl = "https://www.fajarportfolio.my.id";

const websiteTitle = "Fajar Ferdiansyah | Full Stack Web Developer";

const getDescription = (locale: string) => {
  return locale === "en"
    ? "Portfolio of Fajar Ferdiansyah, a Full Stack Web Developer from Ciamis, Indonesia. Exploring modern web development with Next.js, Laravel, TypeScript, and Tailwind CSS."
    : "Portofolio Fajar Ferdiansyah, Full Stack Web Developer asal Ciamis, Indonesia. Mengembangkan website dan aplikasi modern menggunakan Next.js, Laravel, TypeScript, dan Tailwind CSS.";
};

// ========================================
// SEO & SOCIAL MEDIA METADATA
// ========================================

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const description = getDescription(locale);

  const ogImage = `${baseUrl}/${locale}/opengraph-image`;

  const title = websiteTitle;

  return {
    metadataBase: new URL(baseUrl),

    title: {
      default: title,
      template: "%s | Fajar Ferdiansyah",
    },

    description,

    applicationName: "Fajar Portfolio",

    authors: [
      {
        name: "Fajar Ferdiansyah",
        url: baseUrl,
      },
    ],

    creator: "Fajar Ferdiansyah",

    publisher: "Fajar Ferdiansyah",

    keywords: [
      "Fajar Ferdiansyah",
      "Fajar Portfolio",
      "Full Stack Web Developer",
      "Web Developer Ciamis",
      "Frontend Developer",
      "Backend Developer",
      "Next.js Developer",
      "Laravel Developer",
      "TypeScript",
      "Tailwind CSS",
    ],

    alternates: {
      canonical: `/${locale}`,
      languages: {
        id: "/id",
        en: "/en",
      },
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      title,
      description,
      url: `${baseUrl}/${locale}`,
      siteName: "Fajar Portfolio",
      locale: locale === "en" ? "en_US" : "id_ID",
      type: "website",

      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "Fajar Ferdiansyah - Full Stack Web Developer",
          type: "image/png",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@Zars0417",
    },
  };
}

// ========================================
// STATIC LOCALES
// ========================================

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

// ========================================
// ROOT LAYOUT
// ========================================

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
        className={`
          ${figtree.variable}
          ${sora.variable}
          ${geistSans.variable}
          ${geistMono.variable}
          font-sans antialiased
        `}
      >
        <SessionProvider>
          <NextIntlClientProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem={false}
            >
              {/* MOBILE LAYOUT */}
              <div className="lg:hidden">
                <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
                  <div className="flex items-center justify-between px-6 py-4">
                    <span className="font-heading text-lg font-semibold tracking-tight">
                      Fajar Ferdiansyah
                    </span>

                    <SidebarMenu />
                  </div>
                </header>

                <main>{children}</main>
              </div>

              {/* DESKTOP LAYOUT */}
              <div className="hidden min-h-screen lg:grid lg:grid-cols-[300px_1fr]">
                <DesktopSidebar />

                <main className="overflow-y-auto">
                  {children}
                </main>
              </div>
            </ThemeProvider>
          </NextIntlClientProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
