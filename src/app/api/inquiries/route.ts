import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "inquiries.json");

export async function GET() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const inquiries = JSON.parse(raw);
    return NextResponse.json({ inquiries, count: inquiries.length });
  } catch {
    return NextResponse.json({ inquiries: [], count: 0 });
  }
}
