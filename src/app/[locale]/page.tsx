import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { SkillsGrid } from "@/components/sections/skills-grid";
import { Creations } from "@/components/sections/creations";
import { SectionDivider } from "@/components/shared/section-divider";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    alternates: {
      canonical: `/${locale}`,
      languages: {
        id: "/id",
        en: "/en",
        "x-default": "/id",
      },
    },
  };
}

export default function Home() {
  return (
    <>
      <Hero />

      <SectionDivider />

      <SkillsGrid />

      <SectionDivider />

      <Creations />
    </>
  );
}