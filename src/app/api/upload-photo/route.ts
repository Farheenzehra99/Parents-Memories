import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const { dataUrl, filename } = await request.json();

    if (!dataUrl || !filename) {
      return NextResponse.json(
        { success: false, error: "Missing dataUrl or filename" },
        { status: 400 }
      );
    }

    // Ensure public/photos directory exists
    const photosDir = path.join(process.cwd(), "public", "photos");
    if (!fs.existsSync(photosDir)) {
      fs.mkdirSync(photosDir, { recursive: true });
    }

    // Extract base64 and write buffer
    const base64Data = dataUrl.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    const safeFilename = filename.endsWith(".jpg") ? filename : `${filename}.jpg`;
    const filePath = path.join(photosDir, safeFilename);

    fs.writeFileSync(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: `/photos/${safeFilename}`,
      filename: safeFilename,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save photo" },
      { status: 500 }
    );
  }
}
