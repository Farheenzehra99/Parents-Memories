import type { Metadata } from "next";
import { ThemeLanguageProvider } from "@/context/ThemeLanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Meeting of Memories | Yaadon Ki Baithak",
  description: "A digital sanctuary preserving the cherished memories, photos, and prayers of our beloved parents.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" className="scroll-smooth dark">
      <head>
        <meta name="theme-color" content="#1E3A2F" />
      </head>
      <body className="antialiased selection:bg-memorial-accent/25 selection:text-memorial-accent">
        <ThemeLanguageProvider>
          {children}
        </ThemeLanguageProvider>
      </body>
    </html>
  );
}
