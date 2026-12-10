import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

import { parseDemoParams } from "@/lib/demo-params";
import { SITE_URL } from "@/lib/site";

import { readFile } from "fs/promises";
import { join } from "path";

export const runtime = "nodejs";

const WIDTH = 1200;
const HEIGHT = 630;
const PADDING = 72;

// Brand colors
const BRAND_BLUE = "#2563eb";
const INK = "#111827";
const MUTED = "#6b7280";
const BORDER = "#e5e7eb";

let brandFontBuffer: Buffer | undefined;
let brandFontResolved = false;
let brandLogoBuffer: Buffer | undefined;
let brandLogoResolved = false;

/** Cache the brand font read at module scope. Missing file -> default font, log nothing. */
async function loadBrandFont(): Promise<Buffer | undefined> {
  if (brandFontResolved) return brandFontBuffer;
  brandFontResolved = true;
  try {
    brandFontBuffer = await readFile(join(process.cwd(), "app", "fonts", "brand.ttf"));
  } catch {
    // Font file missing: render with the default font, log nothing.
    brandFontBuffer = undefined;
  }
  return brandFontBuffer;
}

async function loadBrandLogo(): Promise<Buffer | undefined> {
  if (brandLogoResolved) return brandLogoBuffer;
  brandLogoResolved = true;
  try {
    brandLogoBuffer = await readFile(join(process.cwd(), "public", "logo.png"));
  } catch {
    brandLogoBuffer = undefined;
  }
  return brandLogoBuffer;
}

const brandFontPromise = loadBrandFont();
const brandLogoPromise = loadBrandLogo();

function fontOptions(buffer: Buffer | undefined): { data: Buffer; name: string; weight: 700; style: "normal" }[] | undefined {
  if (!buffer) return undefined;
  return [
    {
      data: buffer,
      name: "Brand",
      weight: 700 as const,
      style: "normal" as const,
    },
  ];
}

function clinicFontSize(clinic: string): number {
  return clinic.length > 40 ? 52 : 68;
}

export async function GET(request: NextRequest): Promise<Response> {
  const searchParams = request.nextUrl.searchParams;

  const raw = {
    doctor: searchParams.getAll("doctor"),
    clinic: searchParams.getAll("clinic"),
    city: searchParams.getAll("city"),
    phone: searchParams.getAll("phone"),
  };

  const { doctor, clinic, city, query } = parseDemoParams(raw as {
    doctor?: string | string[] | undefined;
    clinic?: string | string[] | undefined;
    city?: string | string[] | undefined;
    phone?: string | string[] | undefined;
  });

  const brandFontBuffer = await brandFontPromise;
  const brandLogoBuffer = await brandLogoPromise;

  const logoDataUrl = brandLogoBuffer
    ? `data:image/png;base64,${brandLogoBuffer.toString("base64")}`
    : undefined;

  const element = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: WIDTH,
        height: HEIGHT,
        backgroundColor: "#ffffff",
        paddingTop: PADDING,
        paddingRight: PADDING,
        paddingBottom: PADDING,
        paddingLeft: PADDING,
        boxSizing: "border-box",
      }}
    >
      {/* Brand row */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 16,
        }}
      >
        {logoDataUrl ? (
          <img
            src={logoDataUrl}
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              objectFit: "contain",
            }}
          />
        ) : (
          <div
            style={{
              width: 44,
              height: 44,
              backgroundColor: BRAND_BLUE,
              borderRadius: 12,
            }}
          />
        )}
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: INK,
            fontFamily: "Brand",
          }}
        >
          FREMN
        </div>
      </div>

      {/* Personalized block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          marginTop: 30,
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: MUTED,
            whiteSpace: "normal",
            fontFamily: "Brand",
          }}
        >
          Personalized demo prepared for
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            color: INK,
            whiteSpace: "normal",
            fontFamily: "Brand",
          }}
        >
          {doctor}
        </div>
        <div
          style={{
            fontSize: clinicFontSize(clinic),
            fontWeight: 700,
            lineHeight: 1.1,
            color: BRAND_BLUE,
            letterSpacing: "-0.02em",
            whiteSpace: "normal",
            fontFamily: "Brand",
          }}
        >
          {clinic}
        </div>
        {city && (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              borderTopWidth: 2,
              borderRightWidth: 2,
              borderBottomWidth: 2,
              borderLeftWidth: 2,
              borderColor: BORDER,
              borderStyle: "solid",
              backgroundColor: "#ffffff",
              paddingTop: 8,
              paddingRight: 18,
              paddingBottom: 8,
              paddingLeft: 18,
              borderRadius: 9999,
              marginTop: 4,
              fontSize: 24,
              color: INK,
              fontFamily: "Brand",
            }}
          >
            {city}
          </div>
        )}
      </div>

      {/* Footer line pinned to the bottom */}
      <div
        style={{
          display: "flex",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: INK,
            whiteSpace: "normal",
            fontFamily: "Brand",
          }}
        >
          See how FREMN answers every patient · fremn.com
        </div>
      </div>
    </div>
  );

  const buffer = await new ImageResponse(element, {
    width: WIDTH,
    height: HEIGHT,
    fonts: fontOptions(brandFontBuffer),
  }).arrayBuffer();

  return new Response(buffer, {
    status: 200,
    headers: {
      "content-type": "image/png",
      "cache-control": "public, max-age=86400",
    },
  });
}
