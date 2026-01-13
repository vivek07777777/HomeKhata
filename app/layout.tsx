import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/app/components/Navbar";
import "./globals.css";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "homeKhata - Simple Home Expense Manager",
  description: "Easy and elegant expense management for your home",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <Navbar />
        {children}
        <footer className="bg-white border-t py-6 text-center text-gray-500 text-sm mt-10">
          <p>🏠 homeKhata - Made Simple for Everyone</p>
          <p className="mt-1">
            No Login Required • Easy to Use • Beautiful Design
          </p>
        </footer>
      </body>
    </html>
  );
}
