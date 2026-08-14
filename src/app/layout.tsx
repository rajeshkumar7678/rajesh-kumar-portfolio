import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import JsonLd from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { ThemeProvider } from "next-themes";
import { LazyMotion, domAnimation } from "framer-motion";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://rajeshkumar.dev"),
  title: {
    default: "Rajesh Kumar | Full Stack Web Developer Portfolio",
    template: "%s | Rajesh Kumar",
  },
  description:
    "Full Stack Web Developer Portfolio of Rajesh Kumar. Specializing in React, Next.js, Node.js, and the MERN stack. Explore my projects and professional experience.",
  keywords: [
    "Rajesh Kumar",
    "Full Stack Developer",
    "Web Developer Portfolio",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MERN Stack Developer",
    "Software Engineer Portfolio",
    "India Web Developer",
  ],
  authors: [{ name: "Rajesh Kumar" }],
  creator: "Rajesh Kumar",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Rajesh Kumar | Full Stack Web Developer",
    description:
      "Passionate about creating modern, scalable, and performant web applications with React, Next.js, and Node.js.",
    url: "https://rajesh-kumar-portfolio.vercel.app/",
    siteName: "Rajesh Kumar Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/profile-image-2.jpeg", // Using existing profile image as fallback OG image
        width: 800,
        height: 600,
        alt: "Rajesh Kumar - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajesh Kumar | Full Stack Web Developer",
    description:
      "Full Stack Web Developer Portfolio - Passionate about creating modern, scalable web applications",
    images: ["/profile-image-2.jpeg"],
    creator: "@rajeshkumar7678",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", sizes: "180x180", type: "image/svg+xml" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.className}>
      <body className="antialiased">
        <GoogleAnalytics />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <JsonLd />
          <LazyMotion features={domAnimation}>
            <Navbar />
            <main className="pt-16">{children}</main>
            <Footer />
            <ScrollToTop />
          </LazyMotion>
        </ThemeProvider>
      </body>
    </html>
  );
}
