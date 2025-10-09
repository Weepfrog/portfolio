import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Zachary Housman — Robotics Engineer",
    template: "%s — Zachary Housman",
  },
  description:
    "Robotics engineer and maker. FRC mechanisms, CAD, controls, and research projects.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Zachary Housman — Robotics Engineer",
    description:
      "Portfolio of robotics, CAD, mechanisms, and research projects.",
    type: "website",
    url: "https://example.com",
    images: [
      { url: "/NortheasternPresentation.jpg", width: 1200, height: 630, alt: "Zachary Housman Portfolio" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zachary Housman — Robotics Engineer",
    description: "Robotics, CAD, mechanisms, and research projects.",
    images: ["/NortheasternPresentation.jpg"],
  },
  icons: { icon: "/favicon.ico" },
  themeColor: "#0B1220",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-black text-white px-3 py-2 rounded">
          Skip to content
        </a>
        <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <nav className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between text-sm">
            <a href="#home" className="font-semibold text-gray-900">ZH</a>
            <div className="flex items-center gap-5 text-gray-700">
              <a href="#experience" className="hover:text-gray-900">Experience</a>
              <a href="#projects" className="hover:text-gray-900">Projects</a>
              <a href="#gallery" className="hover:text-gray-900">Gallery</a>
              <a href="#contact" className="hover:text-gray-900">Contact</a>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
