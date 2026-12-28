import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Vi The Ngo, Full Stack Developer in Odense, Denmark";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const stops = [0, 1, 2];

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#131314",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "96px", color: "#ededec" }}>Vi The Ngo</span>
          <span style={{ fontSize: "36px", color: "#a9a9ac", marginTop: "12px" }}>
            Full Stack Developer, Odense, Denmark
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {stops.map((stop) => (
            <div key={stop} style={{ display: "flex", alignItems: "center" }}>
              {stop > 0 && (
                <div style={{ width: "120px", height: "8px", background: "#c77d4e" }} />
              )}
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "20px",
                  border: "8px solid #c77d4e",
                  background: "#131314",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
