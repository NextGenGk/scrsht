import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Screenshot Vault",
  description: "Your private screenshot archive",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-950">{children}</body>
    </html>
  );
}
