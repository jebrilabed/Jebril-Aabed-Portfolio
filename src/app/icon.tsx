import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0B1020 0%, #10172B 100%)",
          borderRadius: 8,
          border: "1.5px solid #29DDE0",
          position: "relative",
        }}
      >
        {/* Accent dot */}
        <div
          style={{
            position: "absolute",
            top: 3,
            right: 3,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "#FFAD24",
          }}
        />
        {/* Monogram */}
        <span
          style={{
            fontSize: 16,
            fontWeight: 900,
            fontFamily: "system-ui, -apple-system, sans-serif",
            background: "linear-gradient(135deg, #F4F4F8 0%, #29DDE0 100%)",
            backgroundClip: "text",
            color: "transparent",
            letterSpacing: "-0.5px",
          }}
        >
          JA
        </span>
      </div>
    ),
    {
      ...size,
    }
  );
}
