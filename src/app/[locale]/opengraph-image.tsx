import { ImageResponse } from "next/og";

export const alt = "Fajar Ferdiansyah | Full Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const tagline =
    locale === "en"
      ? "Building modern, fast, and responsive web applications."
      : "Membangun aplikasi web yang modern, cepat, dan responsif.";

  const techs = ["Next.js", "Laravel", "TypeScript", "Tailwind CSS"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#fafafa",
          backgroundColor: "#0a0a0a",
          backgroundImage: "linear-gradient(135deg, #0a0a0a 55%, #231b05 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 28,
            color: "#facc15",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: "#facc15",
            }}
          />
          fajarportfolio.my.id
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
            Fajar Ferdiansyah
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 44,
              fontWeight: 600,
              color: "#facc15",
            }}
          >
            Full Stack Web Developer
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 30,
              lineHeight: 1.4,
              color: "#a3a3a3",
              maxWidth: 900,
            }}
          >
            {tagline}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {techs.map((tech) => (
            <div
              key={tech}
              style={{
                display: "flex",
                padding: "10px 24px",
                borderRadius: 999,
                fontSize: 26,
                color: "#e5e5e5",
                border: "2px solid #3f3f46",
                backgroundColor: "#18181b",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}