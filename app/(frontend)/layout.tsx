import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getPayload } from "payload";
import config from "@/payload.config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NL Josephine's Apartments | Luxury Living in Seguku",
  description: "Experience peaceful, healthy living at NL Josephine's Apartments in Seguku, Entebbe Road. Fully furnished units in a warm, Christian-based community.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({
    slug: "settings",
  });

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <WhatsAppButton number={settings?.whatsapp} />
      </body>
    </html>
  );
}
