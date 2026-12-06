import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Fish Dock — Fresh River & Sea Fish Market | Order via WhatsApp",
  description:
    "100% chemical-free fresh river & sea fish sourced daily from Padma, Meghna & Bay of Bengal. Check latest market rates and confirm exact weight on WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${notoBengali.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://api.fishdockbd.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.fishdockbd.com" />
      </head>
      <body className="min-h-full flex flex-col bg-[#f6f9fc] text-[#0a2540]">
        {children}
      </body>
    </html>
  );
}
