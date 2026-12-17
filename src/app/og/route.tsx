import { ImageResponse } from "next/og";

// Fallback social sharing image (used when no image is set in Admin → SEO).
// Served as a plain route instead of the `opengraph-image` file convention, because that
// convention overrides every page's own og:image (product and category photos).
const size = { width: 1200, height: 630 };

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 76, background: "#b5ebd2", color: "#17211d" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="88" height="88" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#db3a1e" /><path d="M12 50V27a10 10 0 0 1 20 0v23M32 50V27a10 10 0 0 1 20 0v23" fill="none" stroke="#fff" strokeWidth="8" /></svg>
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: -2 }}>Electro Mounia</div>
        </div>
        <div style={{ display: "flex", fontSize: 82, fontWeight: 700, letterSpacing: -3, lineHeight: 1.1, maxWidth: 1000 }}>Dites l&apos;appareil et le budget. On vous montre le reste.</div>
        <div style={{ fontSize: 30 }}>Livraison partout au Maroc, paiement à la livraison</div>
      </div>
    ),
    size,
  );
}
