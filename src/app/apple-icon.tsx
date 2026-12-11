import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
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
          borderRadius: 40,
          border: "6px solid #29DDE0",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: "#FFAD24",
          }}
        />
        <span
          style={{
            fontSize: 92,
            fontWeight: 900,
            fontFamily: "system-ui, -apple-system, sans-serif",
            background: "linear-gradient(135deg, #F4F4F8 0%, #29DDE0 100%)",
            backgroundClip: "text",
            color: "transparent",
            letterSpacing: "-2px",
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
