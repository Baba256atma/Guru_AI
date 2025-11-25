import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chakra Visualization",
  description: "React Three Fiber chakra field experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
