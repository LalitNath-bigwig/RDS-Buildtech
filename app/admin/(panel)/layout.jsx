import { connection } from "next/server";
import AdminShell from "@/components/admin/AdminShell";
import { listLeads } from "@/lib/leads";

// proxy.js checks the login before this page opens.
export default async function PanelLayout({ children }) {
  await connection(); // load fresh leads on every visit, never at build time
  const leads = await listLeads().catch((e) => {
    console.error(e);
    return null; // the panel still opens and says the leads could not be loaded
  });
  return <AdminShell username={process.env.ADMIN_ID} initialLeads={leads}>{children}</AdminShell>;
}
