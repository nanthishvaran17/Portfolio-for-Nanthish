import type { Metadata } from "next";
import "./globals.css";
import "./studio.css";
import "./signature.css";
import Header from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nanthishvaran.me"),
  authors: [{ name: "Nanthish S" }],
  openGraph: {
    siteName: "Nanthish S",
    type: "website",
    images: [
      {
        url: "/portfolio-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Nanthish S | Cybersecurity and full-stack development",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/portfolio-preview.jpg"] },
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
              "try{if(localStorage.getItem('portfolio-theme-v2')==='dark')document.documentElement.dataset.theme='dark'}catch{}",
          }}
        />
        <Header />
        <div id="content" tabIndex={-1}>
          {children}
        </div>
        <footer className="siteEnd">
          <div className="wrap">
            <a href="/">Nanthish S</a>
            <a href="/projects">Work</a>
            <a href="/labs">Student lab</a>
            <a href="/studio">Studio</a>
            <a href="/systems">Engineering replay</a>
            <a href="/profile">Recruiter brief</a>
            <a href="/contact">Contact</a>
            <a href="#">Back to top ↑</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
