import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Connect Africa | Blockchain-Powered Utility Ecosystem",
  description: "Connect Africa is a token-powered digital platform solving real African infrastructure and financial access problems using CAFR token.",
  openGraph: {
    title: "Connect Africa | Blockchain-Powered Utility Ecosystem",
    description: "Empowering Africa's Digital Economy through CAFR token. Mobile data, SME microfinance, and global transfers.",
    url: "https://connect-africa.io",
    siteName: "Connect Africa",
    images: [
      {
        url: "/logo_main.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Connect Africa | Blockchain-Powered Utility Ecosystem",
    description: "Empowering Africa's Digital Economy through CAFR token.",
    images: ["/logo_main.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
