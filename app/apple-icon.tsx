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
          background: "#171614",
          borderRadius: 36,
          color: "#F6F3EC",
          fontSize: 108,
          fontFamily: "serif",
        }}
      >
        <span>A</span>
        <span style={{ color: "#C2410C" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
