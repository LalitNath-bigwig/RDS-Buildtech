import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { LogoMark } from "@/components/layout/Logo";
import { COOKIE, isLoggedIn, loginReady } from "@/lib/session";

export const metadata = { title: "Log in" };

export default async function LoginPage() {
  if (isLoggedIn((await cookies()).get(COOKIE)?.value)) redirect("/admin/");
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-ink px-4 py-10">
      <div className="w-full max-w-[400px] rounded-[var(--radius-card)] bg-white p-6 sm:p-8">
        <LogoMark size={72} />
        <h1 className="mt-4 text-[30px] leading-tight">Log in to RDS Admin</h1>
        {loginReady ? <LoginForm /> : <p className="mt-3 text-[15px] text-muted">The login is not set up on this server. Fill in the ADMIN values listed in .env.example, then reload this page.</p>}
      </div>
    </main>
  );
}
