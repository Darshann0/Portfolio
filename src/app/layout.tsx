import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Sudarshan Timalsina",
  description:
    "Sudarshan Timalsina is an AI data operations and IT support professional in Lalitpur, Nepal, experienced in data annotation, QA, network administration, and technical support.",
  metadataBase: new URL("https://sudarshantimalsina.dev"),
  openGraph: {
    title: "Sudarshan Timalsina",
    description:
      "AI data operations and IT support professional in Lalitpur, Nepal.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#070b16] text-zinc-100">{children}</body>
    </html>
  );
}
