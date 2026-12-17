import { ImageResponse } from "next/og";

// Raster logo for Organization JSON-LD (Google prefers PNG/JPG to SVG). Same mark as /icon.svg.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#db3a1e" }}>
        <svg width="512" height="512" viewBox="0 0 64 64"><path d="M12 50V27a10 10 0 0 1 20 0v23M32 50V27a10 10 0 0 1 20 0v23" fill="none" stroke="#fff" strokeWidth="8" /></svg>
      </div>
    ),
    { width: 512, height: 512 },
  );
}
