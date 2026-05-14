import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portable Browser Launchpad",
  description:
    "Plan and generate deployment steps for Vercel-hosted or Render-hosted portable browser setups.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
