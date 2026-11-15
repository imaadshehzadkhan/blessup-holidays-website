import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Blessup Holidays — Explore Kashmir";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-600.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "linear-gradient(135deg, #08241c 0%, #113d30 55%, #1f5361 100%)",
          color: "#f7f3ea",
          padding: 70,
          gap: 60,
        }}
      >
        <img src={src} width={400} height={400} style={{ borderRadius: 400, border: "6px solid #c29a55" }} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, letterSpacing: 10, color: "#d4b072" }}>EXPLORE · KASHMIR</div>
          <div style={{ fontSize: 84, fontWeight: 700, marginTop: 16, lineHeight: 1 }}>Blessup Holidays</div>
          <div style={{ fontSize: 34, marginTop: 24, color: "#dbe9ec", maxWidth: 600 }}>
            Houseboats, Gulmarg snow, Pahalgam meadows & honeymoon packages — planned by locals.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
