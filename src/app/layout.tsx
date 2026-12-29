import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Nanthish S | Cyber Security & Full-Stack Development",
  description:
    "Projects, experience and technical writing by Nanthish S, a Cyber Security student at Nandha Engineering College in Erode, India.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{const t=localStorage.getItem('appearance');if(t)document.documentElement.dataset.theme=t}catch{}",
          }}
        />
        <Header />
        <div id="content" tabIndex={-1}>{children}</div>
      </body>
    </html>
  );
}
