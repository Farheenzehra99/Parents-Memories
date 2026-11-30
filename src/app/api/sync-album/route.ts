import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const { spreads } = await request.json();

    if (!Array.isArray(spreads)) {
      return NextResponse.json(
        { success: false, error: "Invalid spreads array" },
        { status: 400 }
      );
    }

    const photosDir = path.join(process.cwd(), "public", "photos");
    if (!fs.existsSync(photosDir)) {
      fs.mkdirSync(photosDir, { recursive: true });
    }

    let savedCount = 0;

    const updatedSpreads = spreads.map((spread: any, spreadIdx: number) => {
      const leftPageNum = spreadIdx * 2 + 1;
      const rightPageNum = spreadIdx * 2 + 2;

      let newLeft = spread.leftPhoto;
      let newRight = spread.rightPhoto;

      // Check if left photo is base64
      if (typeof newLeft === "string" && newLeft.startsWith("data:image")) {
        try {
          const base64Data = newLeft.replace(/^data:image\/\w+;base64,/, "");
          const buffer = Buffer.from(base64Data, "base64");
          const filename = `photo-${leftPageNum}.jpg`;
          fs.writeFileSync(path.join(photosDir, filename), buffer);
          newLeft = `/photos/${filename}`;
          savedCount++;
        } catch (e) {
          console.error(`Error saving left photo page ${leftPageNum}:`, e);
        }
      }

      // Check if right photo is base64
      if (typeof newRight === "string" && newRight.startsWith("data:image")) {
        try {
          const base64Data = newRight.replace(/^data:image\/\w+;base64,/, "");
          const buffer = Buffer.from(base64Data, "base64");
          const filename = `photo-${rightPageNum}.jpg`;
          fs.writeFileSync(path.join(photosDir, filename), buffer);
          newRight = `/photos/${filename}`;
          savedCount++;
        } catch (e) {
          console.error(`Error saving right photo page ${rightPageNum}:`, e);
        }
      }

      return {
        ...spread,
        leftPhoto: newLeft,
        rightPhoto: newRight,
      };
    });

    return NextResponse.json({
      success: true,
      savedCount,
      updatedSpreads,
    });
  } catch (error) {
    console.error("Sync album error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to sync album spreads" },
      { status: 500 }
    );
  }
}
