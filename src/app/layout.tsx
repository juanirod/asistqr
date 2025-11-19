import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const bricSans = Bricolage_Grotesque({
  variable: "--font-bric-sans",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Admin AsistQR",
  description: "Administra las asistencias de tu evento fácilmente con AsistQR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bricSans.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
