import type React from "react";
import "./globals.css";
import { Philosopher, Cinzel_Decorative } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Navigation from "@/components/navigation";

// Let's try Philosopher - a font with distinctive letterforms and a mystical quality
const philosopher = Philosopher({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-philosopher",
});

// Keep Cinzel Decorative for headings
const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel-decorative",
});

export const metadata = {
  title: "Living Lore Collection - NFTs That Grow With You",
  description:
    "Own a living character that writes its own destiny. Dynamic NFTs that evolve over time with visual transformations and story expansions.",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${philosopher.variable} ${cinzelDecorative.variable} font-philosopher`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
