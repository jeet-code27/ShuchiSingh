import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-primary",
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shuchisingh.vercel.app"),
  title: "Shuchi Singh | Author, Brand Strategist & Speaker",
  description:
    "Shuchi Singh is a bestselling author, brand strategist and speaker with two decades in brand and marketing. Brand consultancy, 1:1 author mentorship, keynotes and workshops.",
  openGraph: {
    title: "Shuchi Singh | Author, Brand Strategist & Speaker",
    description: "Brand consultancy, 1:1 author mentorship, keynotes and workshops from a bestselling author with two decades in brand and marketing.",
    images: [{ url: "/people/shuchi-green.webp", width: 900, height: 1125, alt: "Shuchi Singh" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body>{children}</body>
    </html>
  );
}
