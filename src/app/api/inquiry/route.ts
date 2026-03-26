import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "inquiries.json");

interface Inquiry {
  id: string;
  name: string;
  email: string;
  business: string;
  service: string;
  budget: string;
  message: string;
  timestamp: string;
  status: "new" | "contacted" | "qualified" | "closed";
}

async function ensureDataFile() {
  const dir = path.dirname(DATA_FILE);
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify([], null, 2));
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, business, service, budget, message } = body;

    if (!name || !email || !service) {
      return NextResponse.json(
        { error: "Name, email, and service are required." },
        { status: 400 }
      );
    }

    await ensureDataFile();

    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const inquiries: Inquiry[] = JSON.parse(raw);

    const newInquiry: Inquiry = {
      id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name,
      email,
      business: business || "",
      service,
      budget: budget || "",
      message: message || "",
      timestamp: new Date().toISOString(),
      status: "new",
    };

    inquiries.push(newInquiry);
    await fs.writeFile(DATA_FILE, JSON.stringify(inquiries, null, 2));

    // Log to console for monitoring
    console.log(`[NEW LEAD] ${name} (${email}) — ${service} — ${budget}`);

    return NextResponse.json({
      success: true,
      message: "Inquiry received. We'll be in touch within 24 hours.",
      id: newInquiry.id,
    });
  } catch (error) {
    console.error("Inquiry submission error:", error);
    return NextResponse.json(
      { error: "Failed to process inquiry. Please try again." },
      { status: 500 }
    );
  }
}
