
import { ImageResponse } from "next/og";

export const alt = "Fajar Ferdiansyah | Full Stack Web Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const tagline = "CREATING DIGITAL EXPERIENCES";

  const description =
    locale === "en"
      ? "Building modern websites and applications with creativity and technology."
      : "Membangun website dan aplikasi modern dengan kreativitas dan teknologi.";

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
          padding: "65px 75px",
          color: "#F5E8C8",
          backgroundColor: "#0B0907",
          backgroundImage:
            "radial-gradient(ellipse at 85% 15%, #382817 0%, #0B0907 65%)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 25,
              color: "#D6AD55",
              letterSpacing: 2,
            }}
          >
            <div
              style={{
                width: 13,
                height: 13,
                borderRadius: 20,
                backgroundColor: "#D6AD55",
              }}
            />
            FAJARPORTFOLIO.MY.ID
          </div>

          <div
            style={{
              fontSize: 17,
              color: "#A99A7E",
              letterSpacing: 4,
            }}
          >
            PORTFOLIO 2026
          </div>
        </div>

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 21,
              color: "#D6AD55",
              letterSpacing: 6,
              marginBottom: 22,
            }}
          >
            {tagline}
          </div>

          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -2,
              color: "#F5E8C8",
            }}
          >
            Fajar Ferdiansyah
          </div>

          <div
            style={{
              marginTop: 16,
              fontSize: 38,
              fontWeight: 500,
              color: "#D6AD55",
            }}
          >
            Full Stack Web Developer
          </div>

          <div
            style={{
              marginTop: 22,
              fontSize: 23,
              color: "#B8AD9B",
              maxWidth: 850,
              lineHeight: 1.5,
            }}
          >
            {description}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #57452C",
            paddingTop: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 12,
            }}
          >
            {techs.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "10px 17px",
                  borderRadius: 30,
                  fontSize: 18,
                  color: "#E8DCC4",
                  border: "1px solid #705B38",
                  backgroundColor: "#17120C",
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: 17,
              color: "#D6AD55",
              letterSpacing: 2,
            }}
          >
            EXPLORE MY WORK →
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
