import type { Metadata } from "next";
import "./globals.css";
import "./studio.css";
import "./signature.css";
import "./navigation.css";
import PageMotion from "@/components/PageMotion";
import "./motion.css";
import "./polish.css";
import "./details.css";
import Footer from "@/components/Footer";
import Header from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nanthishvaran.me"),
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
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
      <body id="top">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{const d=document.documentElement.dataset,dark=matchMedia('(prefers-color-scheme: dark)').matches;d.theme=localStorage.getItem('portfolio-theme-v2')||(dark?'dark':'light');d.lite=localStorage.getItem('lite')||'0'}catch{}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Nanthish S",
              url: "https://www.nanthishvaran.me",
              sameAs: [
                "https://github.com/nanthishvaran17",
                "https://www.linkedin.com/in/nanthish-s-7a0a87365",
              ],
              affiliation: {
                "@type": "CollegeOrUniversity",
                name: "Nandha Engineering College",
              },
            }),
          }}
        />
        <Header />
        <PageMotion />
        <div id="content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
