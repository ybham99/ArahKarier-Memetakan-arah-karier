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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #2f4be0 0%, #10162a 100%)",
          borderRadius: "40px",
          padding: "16px",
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
            letterSpacing: "-0.03em",
          }}
        >
          ArahKarier
        </div>
        <div
          style={{
            width: 112,
            height: 10,
            borderRadius: 999,
            backgroundColor: "#ffe45c",
            marginTop: 10,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}