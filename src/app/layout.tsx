import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Room Scholars – Premium Student Accommodation in London",
  description:
    "Find fully furnished student accommodation in prime London locations with flexible stays, verified properties, and 24/7 support. Room Scholars – your trusted student housing partner.",
  keywords:
    "student accommodation London, student housing UK, furnished student rooms, Room Scholars",
  openGraph: {
    title: "Room Scholars – Premium Student Stays in London",
    description:
      "Verified, fully furnished student accommodation across London's prime locations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
