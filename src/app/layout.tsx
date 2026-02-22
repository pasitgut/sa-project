import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";
import AuthInitializer from "@/components/auth/AuthInitializer";

const prompt = Prompt({
  weight: ["400", "500", "600", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-prompt",
});

export const metadata: Metadata = {
  title: "Lung Sounds Tutor",
  description: "ระบบสื่อการเรียนรู้เสียงปอด",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${prompt.variable} font-sans antialiased`}>
        <AuthInitializer>{children}</AuthInitializer>
      </body>
    </html>
  );
}
