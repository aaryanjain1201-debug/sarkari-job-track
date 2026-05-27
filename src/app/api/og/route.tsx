import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "Sarkari Govt Job — India's Fastest Job Tracker";
  const subtitle = searchParams.get("subtitle") || "SSC • UPSC • Railway • Banking • Police";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0A1628 0%, #112240 50%, #0A1628 100%)",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decorative circles */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "rgba(255, 107, 53, 0.08)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            left: "-80px",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "rgba(255, 107, 53, 0.05)",
            display: "flex",
          }}
        />

        {/* Top badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "rgba(255, 107, 53, 0.15)",
            border: "1px solid rgba(255, 107, 53, 0.4)",
            borderRadius: "100px",
            padding: "8px 20px",
            marginBottom: "28px",
          }}
        >
          <span style={{ color: "#FF6B35", fontSize: "16px", fontWeight: 600 }}>
            🇮🇳 sarkarigovtjob.online
          </span>
        </div>

        {/* Main title */}
        <div
          style={{
            fontSize: title.length > 60 ? "36px" : "48px",
            fontWeight: 800,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.2,
            maxWidth: "900px",
            marginBottom: "20px",
            padding: "0 40px",
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: "22px",
            color: "#8892B0",
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          {subtitle}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
            background: "rgba(255, 107, 53, 0.1)",
            border: "1px solid rgba(255, 107, 53, 0.2)",
            borderRadius: "12px",
            padding: "14px 32px",
          }}
        >
          {["Free Job Alerts", "Exam Dates", "Admit Cards", "Results"].map((item) => (
            <span
              key={item}
              style={{
                color: "#FF6B35",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              ✓ {item}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
