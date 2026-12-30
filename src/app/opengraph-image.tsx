import { ImageResponse } from "next/og";

// Generated share image (1200x630) for WhatsApp/Facebook/Twitter link
// previews. Pure code + text, so it works with the text-only GitHub push —
// no binary image file needed.
export const alt = "Faheem Super Store — biscuits, nimko, tea, cola and grocery, Rs. 30 to Rs. 150";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          backgroundColor: "#14532d",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            backgroundColor: "#e8a317",
            color: "#292524",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 2,
            padding: "10px 22px",
            borderRadius: 12,
          }}
        >
          FREE DELIVERY UNDER 1 KM
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.05,
          }}
        >
          Faheem Super Store
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 40,
            color: "#cbd5c0",
          }}
        >
          Biscuits · Nimko · Tea · Cola · Grocery
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontSize: 34,
            color: "#f5c542",
            fontWeight: 700,
          }}
        >
          Rs. 30 to Rs. 150 · Cash on Delivery · Order on WhatsApp
        </div>
      </div>
    ),
    size
  );
}
