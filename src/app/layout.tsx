import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Fira_Code } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/ui/CustomCursor';
import ParticleBackground from '@/components/ui/ParticleBackground';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira-code',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nanthish S | Cyber Security Specialist & Full Stack Developer',
  description: 'Portfolio of Nanthish S, CSE Cyber Security Student and Full Stack Developer. Building secure Web solutions integrated with AI engines.',
  keywords: ['Nanthish S', 'Cyber Security Portfolio', 'Full Stack Developer', 'AI Career Advisor', 'Network Security', 'Nandha Engineering College'],
  authors: [{ name: 'Nanthish S' }],
  viewport: 'width=device-width, initial-scale=1.0',
  metadataBase: new URL('https://nanthish.dev'), // Placeholder
  openGraph: {
    title: 'Nanthish S | Cyber Security Specialist & Full Stack Developer',
    description: 'Portfolio of Nanthish S, CSE Cyber Security Student. Building secure Web solutions integrated with AI engines.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${firaCode.variable} scroll-smooth`}>
      <body className="bg-cyber-bg text-cyber-text font-sans antialiased overflow-x-hidden relative min-h-screen">
        {/* Custom interactive mouse cursor trail */}
        <CustomCursor />

        {/* Dynamic network nodes background */}
        <ParticleBackground />

        {/* Main layout contents */}
        <div className="relative z-10 w-full min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
