import ChatBotWidget from "@/components/ui/ChatBotWidget";
import Contact from "@/components/sections/Contact";
export const metadata = {alternates:{canonical:"/contact",types:{"application/rss+xml":"/feed.xml"}}, title: "Contact | Nanthish S" };
export default function Reach() {
  return (
    <main className="wrap" id="contact">
      <Contact standalone />
      <ChatBotWidget />
    </main>
  );
}
