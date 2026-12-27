import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tekron 3.0 — Robo Soccer",
  description: "Points • W/L • Goal Diff • Own /api/rfid/scan gate entry & Goal IR telemetry",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
