
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";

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

  const description =
    locale === "en"
      ? "Building modern websites and applications with creativity and technology."
      : "Membangun website dan aplikasi modern dengan kreativitas dan teknologi.";

  const techs = ["Next.js", "Laravel", "TypeScript", "Tailwind CSS"];

  // Membaca foto langsung dari folder public
  const photoBase64 = await readFile(
    join(process.cwd(), "public", "fajar-profile.jpeg"),
    "base64"
  );

  const photoSrc = `data:image/jpeg;base64,${photoBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          backgroundColor: "#0B0907",
          backgroundImage:
            "linear-gradient(115deg, #0B0907 55%, #241B0C 100%)",
          color: "#F5E8C8",
          position: "relative",
        }}
      >
        {/* LEFT CONTENT */}
        <div
          style={{
            width: "65%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "58px 35px 48px 65px",
          }}
        >
          {/* BRAND */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              color: "#D6AD55",
              letterSpacing: 3,
            }}
          >
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: 20,
                backgroundColor: "#D6AD55",
              }}
            />
            FAJARPORTFOLIO.MY.ID
          </div>

          {/* MAIN TEXT */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                fontSize: 17,
                color: "#D6AD55",
                letterSpacing: 4,
                marginBottom: 20,
              }}
            >
              CREATING DIGITAL EXPERIENCES
            </div>

            <div
              style={{
                fontSize: 55,
                fontWeight: 700,
                lineHeight: 1.15,
                color: "#F5E8C8",
              }}
            >
              Fajar
              <br />
              Ferdiansyah
            </div>

            <div
              style={{
                fontSize: 27,
                color: "#D6AD55",
                marginTop: 17,
                fontWeight: 500,
              }}
            >
              Full Stack Web Developer
            </div>

            <div
              style={{
                fontSize: 19,
                color: "#B8AD9B",
                marginTop: 20,
                lineHeight: 1.5,
                maxWidth: 610,
              }}
            >
              {description}
            </div>
          </div>

          {/* TECHNOLOGIES */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 15,
            }}
          >
            <div
              style={{
                display: "flex",
                height: 1,
                backgroundColor: "#57452C",
                width: "100%",
              }}
            />

            <div
              style={{
                display: "flex",
                gap: 9,
                flexWrap: "wrap",
              }}
            >
              {techs.map((tech) => (
                <div
                  key={tech}
                  style={{
                    display: "flex",
                    padding: "8px 12px",
                    borderRadius: 20,
                    fontSize: 14,
                    color: "#E8DCC4",
                    border: "1px solid #705B38",
                    backgroundColor: "#17120C",
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PHOTO */}
        <div
          style={{
            width: "35%",
            height: "100%",
            display: "flex",
            position: "relative",
            overflow: "hidden",
            backgroundColor: "#211A12",
          }}
        >
          <img
            src={photoSrc}
            width={420}
            height={630}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />

          {/* GOLD BORDER */}
          <div
            style={{
              position: "absolute",
              top: 22,
              right: 22,
              bottom: 22,
              left: 22,
              border: "1px solid #D6AD55",
              opacity: 0.65,
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
