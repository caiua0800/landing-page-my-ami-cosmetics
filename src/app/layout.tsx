import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageContext";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "MyAmi Aesthetics | Premium Aesthetic Treatments in London",
  description:
    "Premium aesthetic clinic in Battersea, London. Botox, Hyaluronic Acid Fillers, Lymphatic Drainage, Non-Surgical Rhinoplasty, Acne Treatment and more. Book your consultation today.",
  keywords:
    "aesthetics london, botox london, hyaluronic acid fillers, lymphatic drainage, non-surgical rhinoplasty, acne treatment, battersea aesthetics clinic",
  openGraph: {
    title: "MyAmi Aesthetics | Premium Aesthetic Treatments in London",
    description:
      "Premium aesthetic clinic in Battersea, London. Book your transformation today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-[#FAF8F5] antialiased overflow-x-hidden">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
