import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caseworker Task Manager",
  description: "Task management system for the DTS developer technical test.",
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