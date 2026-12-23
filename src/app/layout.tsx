import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeCraft | Learning for Curious Minds",
  description:
    "Live online K–12 learning in coding, mathematics, creativity and technology for curious young learners.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
