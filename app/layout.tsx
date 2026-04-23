import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Irfan | Full-Stack ML Engineer & Healthcare AI Researcher",
  description:
    "Portfolio of Muhammad Irfan — Full-Stack Machine Learning Engineer specializing in Medical Imaging, Healthcare AI, and Deep Learning. MS Data Science at Dong-A University, South Korea.",
  keywords: [
    "Muhammad Irfan",
    "Machine Learning Engineer",
    "Healthcare AI",
    "Medical Imaging",
    "Deep Learning",
    "Portfolio",
    "Data Science",
    "Dong-A University",
  ],
  authors: [{ name: "Muhammad Irfan" }],
  openGraph: {
    title: "Muhammad Irfan | Full-Stack ML Engineer",
    description:
      "Building Scalable AI Systems for Healthcare — Portfolio of Muhammad Irfan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#020617] text-slate-100">{children}</body>
    </html>
  );
}
