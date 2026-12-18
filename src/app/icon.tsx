import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#9d8cff", borderRadius: 16, color: "#07070a", fontSize: 30, fontWeight: 800, letterSpacing: -1 }}>
        AK
      </div>
    ),
    size
  );
}
