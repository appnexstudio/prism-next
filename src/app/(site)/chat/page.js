import { redirect } from "next/navigation";
import { ChatView } from "@/components/chat/ChatView";
import { getSession } from "@/server/auth/session";

export const metadata = {
  title: "Studio",
  description: "Prism Studio — conversational UI/UX intelligence for your product workflows.",
  robots: { index: false, follow: false },
};

export default async function ChatPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login?next=/chat");
  }

  return <ChatView user={session} />;
}
