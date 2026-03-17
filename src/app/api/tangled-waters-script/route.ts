import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

// Same password list — keep in sync with pilot-script page
const VALID_PASSWORDS: Record<string, string> = {
  zerogravity2026: "Zero Gravity Management",
  hellosunshine2026: "Hello Sunshine",
  management360: "Management 360",
  mosaicla2026: "Mosaic LA",
  industryent2026: "Industry Entertainment",
  stridemgmt2026: "Stride Management",
  underground2026: "Underground Films",
  alignedent2026: "Aligned Entertainment",
  uta2026: "United Talent Agency",
  writershouse2026: "Writers House",
  bookgroup2026: "The Book Group",
  parkfine2026: "Park & Fine",
  mrcent2026: "MRC Entertainment",
  foliolit2026: "Folio Lit",
  queenchristy2026: "Kettering Productions (Internal)",
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const accessCode = searchParams.get("access")?.toLowerCase().trim();

  if (!accessCode || !VALID_PASSWORDS[accessCode]) {
    return new NextResponse("Unauthorized - Invalid access code", { status: 401 });
  }

  try {
    const pdfPath = path.join(process.cwd(), "src", "scripts", "TangledWaters_S1E1_Pilot.pdf");
    const pdfBuffer = await readFile(pdfPath);

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline; filename=TangledWaters_S1E1_Pilot.pdf",
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  } catch (error) {
    console.error("Error serving PDF:", error);
    return new NextResponse("Error loading script", { status: 500 });
  }
}
