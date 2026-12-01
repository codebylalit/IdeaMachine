import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Playfair_Display,
  Silkscreen,
  Space_Mono,
} from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Idea Machine — AI Creative Studio for YouTube Metadata",
  description:
    "Turn your next song or film into scroll-stopping YouTube titles, descriptions, and hashtags. Built for musicians, filmmakers, and creative teams.",
  keywords: [
    "YouTube metadata generator",
    "AI creative studio",
    "music YouTube titles",
    "short film YouTube description",
    "Idea Machine",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} ${silkscreen.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-[100dvh] bg-cream text-ink antialiased selection:bg-butter-yellow selection:text-ink">
        {children}
      </body>
    </html>
  );
}
