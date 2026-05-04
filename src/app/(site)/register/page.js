import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { getSession } from "@/server/auth/session";

export const metadata = {
  title: "Create account",
  description: "Create a Prism workspace to start designing with senior-level UX intelligence.",
  alternates: { canonical: "/register" },
  robots: { index: false, follow: true },
};

export default async function RegisterPage() {
  const session = await getSession();
  if (session) {
    redirect("/chat");
  }

  return <RegisterForm />;
}
