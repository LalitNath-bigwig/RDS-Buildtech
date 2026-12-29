import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { tooMany } from "@/lib/http";
import { listLeads } from "@/lib/leads";
import Lead from "@/models/Lead";

// Public: the website form.
export async function POST(request) {
  try {
    if (tooMany(request, "lead", 20, 10)) {
      return NextResponse.json({ error: "Too many enquiries. Please call us instead." }, { status: 429 });
    }

    const body = (await request.json().catch(() => null)) ?? {};

    // Hidden field that only bots fill in.
    if (body.hp_field) return NextResponse.json({ ok: true }, { status: 201 });

    // Only these fields are taken from the form. The rules are in models/Lead.js.
    const { name, phone, email, service, location, plotSize, message, source } = body;
    await connectDB();
    await Lead.create({ name, phone, email, service, location, plotSize, message, source });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    if (e.name === "ValidationError") {
      const [first] = Object.values(e.errors);
      return NextResponse.json({ error: first.message }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "Your enquiry was not sent." }, { status: 500 });
  }
}

// Admin only: proxy.js checks the login.
export async function GET() {
  try {
    return NextResponse.json({ leads: await listLeads() });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "The database cannot be reached." }, { status: 500 });
  }
}
