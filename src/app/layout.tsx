import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rajesh Kumar | Portfolio",
  description:
    "Full Stack Web Developer Portfolio - Passionate about creating modern, scalable web applications with React, Next.js, and Node.js",
  keywords: [
    "Rajesh Kumar",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "Portfolio",
    "Web Developer",
  ],
  authors: [{ name: "Rajesh Kumar" }],
  creator: "Rajesh Kumar",
  openGraph: {
    title: "Rajesh Kumar | Full Stack Developer",
    description:
      "Full Stack Web Developer Portfolio - Passionate about creating modern, scalable web applications",
    url: "https://rajeshkumar.dev",
    siteName: "Rajesh Kumar Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajesh Kumar | Full Stack Developer",
    description:
      "Full Stack Web Developer Portfolio - Passionate about creating modern, scalable web applications",
    creator: "@rajeshkumar",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#2dd4bf" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="pt-16">{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
