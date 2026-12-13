import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #2f4be0 0%, #17213a 100%)",
          borderRadius: "16px",
          padding: "6px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          AK
        </div>
        <div
          style={{
            width: 34,
            height: 6,
            borderRadius: 999,
            backgroundColor: "#ffe45c",
            marginTop: 5,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}