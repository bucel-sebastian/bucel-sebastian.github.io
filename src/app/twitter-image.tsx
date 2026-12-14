import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// Image metadata
export const alt = "Ion-Sebastian Bucel — Full Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * Twitter/X preview card — intentionally identical to `opengraph-image.tsx`.
 * The Next 16 file conventions document separate `opengraph-image` and
 * `twitter-image` routes (no shared/re-export pattern is specified), so each
 * file carries its own exports and render. Keep the two in sync when editing.
 * Colours are the site's dark-theme tokens inlined as literals
 * (home.css `.home[data-theme="dark"]`): background #0e0d14,
 * foreground #f1eefb, primary #6d5efc, primary-text #a497ff,
 * muted #a3a1b8. Layout is flexbox-only divs — satori supports no grid.
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: "#0e0d14",
          padding: "72px 88px",
          fontFamily: "Arial, Helvetica, sans-serif",
          position: "relative",
        }}
      >
        {/* soft violet glow circles, top right */}
        <div
          style={{
            position: "absolute",
            top: "-190px",
            right: "-160px",
            width: "540px",
            height: "540px",
            borderRadius: "50%",
            backgroundColor: "rgba(109, 94, 252, 0.16)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "-90px",
            right: "-60px",
            width: "340px",
            height: "340px",
            borderRadius: "50%",
            border: "1px solid rgba(139, 125, 255, 0.35)",
            display: "flex",
          }}
        />

        {/* monogram, echoing the header logo */}
        <div
          style={{
            position: "absolute",
            top: "56px",
            right: "88px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "80px",
            height: "64px",
            borderRadius: "12px",
            border: "1px solid rgba(241, 238, 251, 0.22)",
            color: "#a497ff",
            fontSize: "20px",
            fontWeight: 700,
            letterSpacing: "1px",
          }}
        >
          {"[BIS]"}
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          {/* eyebrow: accent rule + label */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              marginBottom: "34px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "6px",
                borderRadius: "3px",
                backgroundColor: "#6d5efc",
                display: "flex",
                marginRight: "18px",
              }}
            />
            <div
              style={{
                fontSize: "21px",
                fontWeight: 700,
                letterSpacing: "5px",
                color: "#a497ff",
                display: "flex",
              }}
            >
              PORTFOLIO
            </div>
          </div>

          {/* name */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "96px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-2px",
              color: "#f1eefb",
            }}
          >
            <div style={{ display: "flex" }}>Ion-Sebastian</div>
            <div style={{ display: "flex", color: "#8b7dff" }}>Bucel</div>
          </div>

          {/* role */}
          <div
            style={{
              display: "flex",
              fontSize: "42px",
              fontWeight: 600,
              lineHeight: 1.2,
              letterSpacing: "-0.5px",
              color: "#a497ff",
              marginTop: "30px",
            }}
          >
            Full Stack Developer
          </div>

          {/* subline */}
          <div
            style={{
              display: "flex",
              fontSize: "25px",
              fontWeight: 400,
              lineHeight: 1.4,
              color: "#a3a1b8",
              marginTop: "18px",
            }}
          >
            Constanta, Romania · TypeScript · Node.js · Laravel · Next.js
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
