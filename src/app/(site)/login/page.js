import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { getSession } from "@/server/auth/session";

export const metadata = {
  title: "Sign in",
  description: "Log in to your Prism workspace for AI-guided UI and UX workflows.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default async function LoginPage() {
  const session = await getSession();
  if (session) {
    redirect("/chat");
  }

  return <LoginForm />;
}
