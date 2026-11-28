
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Khata | Smarter Business Management",
  description:
    "Manage customers, track credit, record payments, and simplify your business with an AI-powered digital khata.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
