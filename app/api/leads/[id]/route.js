import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { statuses } from "@/lib/lead-options";
import Lead from "@/models/Lead";

// Admin only: proxy.js checks the login.
export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => null);

    if (!statuses.includes(body?.status)) {
      return NextResponse.json({ error: "Unknown status." }, { status: 400 });
    }

    await connectDB();
    const lead = isValidObjectId(id) && (await Lead.findByIdAndUpdate(id, { status: body.status }));
    if (!lead) return NextResponse.json({ error: "Lead not found." }, { status: 404 });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "The database cannot be reached." }, { status: 500 });
  }
}

// Admin only: proxy.js checks the login. A lead that is already gone counts as deleted.
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) return NextResponse.json({ error: "Lead not found." }, { status: 404 });

    await connectDB();
    await Lead.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "The database cannot be reached." }, { status: 500 });
  }
}
