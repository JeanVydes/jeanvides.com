import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const url = "https://jean.taminaka.com";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: "Jean Vides | Backend Engineer & Creative Designer",
    template: "%s | Jean Vides",
  },
  description:
    "Portfolio of Jean Vides — Backend Engineer & Creative Designer. Rust, distributed systems, AI/ML, and design.",
  keywords: [
    "Jean Vides",
    "backend engineer",
    "creative designer",
    "Rust",
    "portfolio",
    "software engineering",
    "AI",
    "distributed systems",
  ],
  authors: [{ name: "Jean Vides", url }],
  creator: "Jean Vides",
  publisher: "Jean Vides",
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
    type: "website",
    locale: "en_US",
    url,
    siteName: "Jean Vides | Portfolio",
    title: "Jean Vides | Backend Engineer & Creative Designer",
    description:
      "Portfolio of Jean Vides — Backend Engineer & Creative Designer. Rust, distributed systems, AI/ML, and design.",
    images: [
      {
        url: `${url}/api/og`,
        width: 1200,
        height: 630,
        alt: "Jean Vides — Backend Engineer & Creative Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jean Vides | Backend Engineer & Creative Designer",
    description:
      "Portfolio of Jean Vides — Backend Engineer & Creative Designer. Rust, distributed systems, AI/ML, and design.",
    images: [`${url}/api/og`],
    creator: "@jeanvydes",
  },
  icons: {
    icon: "/favicon.ico",
  },
  appleWebApp: {
    title: "Jean Vides",
    statusBarStyle: "black-translucent",
  },
  alternates: {
    canonical: url,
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
      className={`${spaceGrotesk.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-[#111] font-sans selection:bg-[#111] selection:text-[#EFEEEA]">
        {children}
      </body>
    </html>
  );
}
