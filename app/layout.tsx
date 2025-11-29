import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import MenuBar from "../components/MenuBar";

export const metadata: Metadata = {
  title: "Chakra Visualization",
  description: "React Three Fiber chakra field experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[var(--background)] text-[var(--foreground)]">
        <MenuBar />
        {children}
      </body>
    </html>
  );
}
