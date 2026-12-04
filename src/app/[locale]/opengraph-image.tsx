
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";

export const alt =
  "Fajar Ferdiansyah | Full Stack Web Developer";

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

  // ========================================
  // CONTENT
  // ========================================

  const isEnglish = locale === "en";

  const description = isEnglish
    ? "Building modern websites and digital solutions through creativity, technology, and innovation."
    : "Membangun website dan solusi digital modern melalui kreativitas, teknologi, dan inovasi.";

  const techs = [
    "NEXT.JS",
    "LARAVEL",
    "TYPESCRIPT",
    "TAILWIND CSS",
  ];

  // ========================================
  // PROFILE IMAGE
  // ========================================

  const photoBase64 = await readFile(
    join(process.cwd(), "public", "fajar-profile.jpeg"),
    "base64"
  );

  const photoSrc = `data:image/jpeg;base64,${photoBase64}`;

  // ========================================
  // IMAGE GENERATION
  // ========================================

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#090909",
          color: "#F5EBD5",
        }}
      >
        {/* BACKGROUND DECORATION */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 650,
            height: 630,
            display: "flex",
            backgroundImage:
              "linear-gradient(135deg, #17120B 0%, #0D0C0A 75%)",
            opacity: 0.9,
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 8,
            height: 630,
            display: "flex",
            backgroundColor: "#C8A45D",
          }}
        />

        {/* LEFT CONTENT */}
        <div
          style={{
            width: 770,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "54px 30px 45px 66px",
            position: "relative",
          }}
        >
          {/* BRAND */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 13,
            }}
          >
            <div
              style={{
                width: 35,
                height: 35,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #C8A45D",
                borderRadius: 8,
                color: "#D9B66E",
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              F.
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  color: "#F5EBD5",
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: 2,
                }}
              >
                FAJAR PORTFOLIO
              </div>

              <div
                style={{
                  color: "#94856D",
                  fontSize: 10,
                  letterSpacing: 3,
                  marginTop: 4,
                }}
              >
                PERSONAL DIGITAL SPACE
              </div>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 23,
              }}
            >
              <div
                style={{
                  width: 35,
                  height: 1,
                  display: "flex",
                  backgroundColor: "#C8A45D",
                }}
              />

              <div
                style={{
                  color: "#D9B66E",
                  fontSize: 15,
                  letterSpacing: 4,
                  fontWeight: 600,
                }}
              >
                CREATING DIGITAL EXPERIENCES
              </div>
            </div>

            {/* NAME */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                color: "#F5EBD5",
                fontSize: 65,
                fontWeight: 700,
                letterSpacing: -2,
                lineHeight: 1.08,
              }}
            >
              <div>Fajar</div>
             <div
  style={{
    display: "flex",
    alignItems: "center",
  }}
>
  Ferdiansyah
  <span style={{ color: "#C8A45D" }}>.</span>
</div>
            </div>

            {/* ROLE */}
            <div
              style={{
                display: "flex",
                marginTop: 22,
                color: "#D9B66E",
                fontSize: 23,
                fontWeight: 600,
                letterSpacing: 0.5,
              }}
            >
              Full Stack Web Developer
            </div>

            {/* DESCRIPTION */}
            <div
              style={{
                display: "flex",
                maxWidth: 590,
                marginTop: 17,
                color: "#B5AA97",
                fontSize: 17,
                lineHeight: 1.6,
              }}
            >
              {description}
            </div>
          </div>

          {/* FOOTER */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 17,
            }}
          >
            <div
              style={{
                width: "100%",
                height: 1,
                display: "flex",
                backgroundColor: "#51432C",
              }}
            />

            {/* TECHNOLOGIES */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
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
                    borderRadius: 5,
                    border: "1px solid #675432",
                    backgroundColor: "#17140F",
                    color: "#E8D8B8",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: 1,
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>

            {/* WEBSITE */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  color: "#D9B66E",
                  fontSize: 14,
                  letterSpacing: 1,
                }}
              >
                WWW.FAJARPORTFOLIO.MY.ID
              </div>

              <div
                style={{
                  color: "#81745E",
                  fontSize: 12,
                }}
              >
                PORTFOLIO — 2026
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PHOTO SECTION */}
        <div
          style={{
            width: 430,
            height: 630,
            display: "flex",
            position: "relative",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#17130D",
          }}
        >
          {/* PHOTO */}
          <img
            src={photoSrc}
            width={430}
            height={630}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />

          {/* PHOTO OVERLAY */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              backgroundImage:
                "linear-gradient(90deg, rgba(9,9,9,0.25), transparent 55%), linear-gradient(0deg, rgba(9,9,9,0.3), transparent 35%)",
            }}
          />

          {/* GOLD FRAME */}
          <div
            style={{
              position: "absolute",
              top: 25,
              right: 25,
              bottom: 25,
              left: 25,
              display: "flex",
              border: "1px solid #D9B66E",
              opacity: 0.75,
            }}
          />

          {/* TOP LABEL */}
          <div
            style={{
              position: "absolute",
              top: 42,
              right: 43,
              display: "flex",
              color: "#F5EBD5",
              fontSize: 10,
              letterSpacing: 3,
              fontWeight: 600,
            }}
          >
            EST. 2025
          </div>

          {/* BOTTOM LABEL */}
          <div
            style={{
              position: "absolute",
              bottom: 42,
              left: 43,
              display: "flex",
              flexDirection: "column",
              color: "#F5EBD5",
            }}
          >
            <div
              style={{
                fontSize: 11,
                letterSpacing: 3,
                color: "#D9B66E",
              }}
            >
              DEVELOPER & CREATOR
            </div>

            <div
              style={{
                marginTop: 7,
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              Fajar Ferdiansyah
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
