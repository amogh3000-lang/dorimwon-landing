import { ImageResponse } from "next/og";

export const alt = "도림원 - 부산 대연동 고수차·보이차 전문 공간";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          backgroundColor: "#1c1c1a",
          color: "#f7f3ea",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>도림원</div>
        <div style={{ marginTop: 24, fontSize: 32, color: "#c8a15b" }}>
          부산 대연동 고수차·보이차 전문 공간
        </div>
      </div>
    ),
    { ...size }
  );
}
