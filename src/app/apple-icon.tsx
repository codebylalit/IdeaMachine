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
          background: "#FAF8F0",
        }}
      >
        <div
          style={{
            position: "relative",
            width: 136,
            height: 136,
            display: "flex",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              width: 126,
              height: 126,
              borderRadius: 32,
              background: "#252321",
            }}
          />
          <div
            style={{
              position: "relative",
              width: 126,
              height: 126,
              borderRadius: 32,
              background: "#FFF0A6",
              border: "8px solid #252321",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="96" height="96" viewBox="0 0 32 32" fill="none">
              <path
                d="M16.2 10.6 A5.5 5.5 0 1 0 16.2 18.6"
                stroke="#252321"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <circle
                cx="22.4"
                cy="18.8"
                r="2.8"
                fill="#F5CFDB"
                stroke="#252321"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
