"use client";

import { useLocale, useTranslations } from "next-intl";
import { Download } from "lucide-react";

const cvFiles = {
  id: "/cv/CV-Fajar-Ferdiansyah-ID.pdf",
  en: "/cv/CV-Fajar-Ferdiansyah-EN.pdf",
} as const;

export function DownloadCvButton({ className = "" }: { className?: string }) {
  const t = useTranslations("hero");
  const locale = useLocale() as "id" | "en";
  const href = cvFiles[locale] ?? cvFiles.id;

  return (
    <a
      href={href}
      download
      className={`inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-yellow-300 ${className}`}
    >
      <Download className="size-4" />
      {t("downloadCv")}
    </a>
  );
}