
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

const websiteTitle =
  "Fajar Ferdiansyah | Full Stack Web Developer";

const getDescription = (locale: string) => {
  return locale === "en"
    ? "Discover the portfolio of Fajar Ferdiansyah, a Full Stack Web Developer from Ciamis, Indonesia. Explore web development projects, skills, experience, and modern digital solutions using Next.js, Laravel, TypeScript, and Tailwind CSS."
    : "Kenali Fajar Ferdiansyah, Full Stack Web Developer dari Ciamis, Indonesia. Jelajahi portofolio, proyek website, keahlian, dan pengalaman dalam membangun solusi digital menggunakan Next.js, Laravel, TypeScript, dan Tailwind CSS.";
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

  const isEnglish = locale === "en";
  const description = getDescription(locale);

  const ogImage = `${baseUrl}/${locale}/opengraph-image`;

  return {
    metadataBase: new URL(baseUrl),

    title: {
      default: websiteTitle,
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
      "Fajar Ferdiansyah Portfolio",
      "Fajar Portfolio",
      "Full Stack Web Developer",
      "Full Stack Web Developer Indonesia",
      "Web Developer Ciamis",
      "Frontend Developer",
      "Backend Developer",
      "Next.js Developer",
      "React Developer",
      "Laravel Developer",
      "TypeScript Developer",
      "JavaScript Developer",
      "Python Developer",
      "Tailwind CSS",
    ],

    alternates: {
      canonical: `/${locale}`,

      languages: {
        id: "/id",
        en: "/en",
        "x-default": "/id",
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
      title: websiteTitle,
      description,
      url: `${baseUrl}/${locale}`,
      siteName: "Fajar Portfolio",
      locale: isEnglish ? "en_US" : "id_ID",
      alternateLocale: isEnglish ? ["id_ID"] : ["en_US"],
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
      title: websiteTitle,
      description,
      images: [ogImage],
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

  const isEnglish = locale === "en";

  // ========================================
  // STRUCTURED DATA (JSON-LD)
  // ========================================

  const jsonLd = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,

        name: "Fajar Ferdiansyah",

        url: `${baseUrl}/id`,

        jobTitle: "Full Stack Web Developer",

        description: isEnglish
          ? "Full Stack Web Developer from Ciamis, Indonesia, specializing in modern web development."
          : "Full Stack Web Developer dari Ciamis, Indonesia, yang berfokus pada pengembangan website dan aplikasi modern.",

        knowsAbout: [
          "Web Development",
          "Frontend Development",
          "Backend Development",
          "Next.js",
          "React",
          "Laravel",
          "TypeScript",
          "JavaScript",
          "Python",
          "Tailwind CSS",
        ],
      },

      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,

        url: baseUrl,

        name: "Fajar Portfolio",

        alternateName: "Fajar Ferdiansyah Portfolio",

        description: isEnglish
          ? "Official portfolio website of Fajar Ferdiansyah."
          : "Website portofolio resmi Fajar Ferdiansyah.",

        inLanguage: ["id-ID", "en-US"],

        author: {
          "@id": `${baseUrl}/#person`,
        },
      },
    ],
  };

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
        {/* STRUCTURED DATA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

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
