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
  title: "Shuchi Singh | Author, Brand Consultant & Mental Health Coach",
  description:
    "Bestselling author, brand & content strategist and MSc Psychology therapist. Books, brand consulting and therapy that start with the right story.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body>{children}</body>
    </html>
  );
}
