import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Design & Make: Autodesk x LA28 Strategy Dashboard",
  description:
    "Executive-style strategy dashboard prototype demonstrating how Autodesk could activate LA28 to deepen manufacturing segment brand impact and industry engagement.",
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
