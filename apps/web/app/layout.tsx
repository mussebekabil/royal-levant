import type { Metadata } from "next";
import { Inter, Pinyon_Script } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const pinyonScript = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pinyon-script",
});

export const metadata: Metadata = {
  title: "Royal Levant — Authentic Levantine Food Products",
  description:
    "Premium quality Levantine food products from the Hanin Jibal Afrin brand. Olive oils, olives, pomegranate molasses, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${pinyonScript.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-brand-green">
        {children}
      </body>
    </html>
  );
}
