import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Iron Planner - Game of Thrones Day Planner",
  description: "Plan your day like you're ruling the Seven Kingdoms",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
