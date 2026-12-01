import type { Metadata } from "next";
import { Cormorant_Garamond, Newsreader, Outfit } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-ui",
  weight: ["400", "500", "600"],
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
    <html
      lang="en"
      className={`${newsreader.variable} ${cormorant.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">{children}</body>
    </html>
  );
}
