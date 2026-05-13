import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quiz Engagement Heatmap – See Where Students Struggle",
  description: "Visual heatmaps showing which quiz questions cause the most confusion, time spent, and wrong answers. Built for online course creators."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="978deb37-9b01-4dc1-8a7d-446a1869fbfd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
