import Lead from "@/models/Lead";
import { connectDB } from "./db";

const delhiTime = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

// Every lead, newest first. Used by the admin pages and the API.
export async function listLeads() {
  await connectDB();
  const leads = await Lead.find().sort({ createdAt: -1 }).lean();
  return leads.map(({ _id, createdAt, ...lead }) => ({
    ...lead,
    id: _id.toString(),
    received: delhiTime.format(createdAt),
  }));
}
