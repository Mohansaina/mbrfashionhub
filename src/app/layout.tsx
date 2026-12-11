import type { Metadata, Viewport } from "next";
import { Oswald, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MBR Fashion Hub | The Men's Wear — Anakapalli, Gajuwaka & Vizag",
  description:
    "Official storefront for MBR Fashion Hub (Prop: M Bhupathi Raj #MBR). Curated men's formals, casuals, co-ord sets & footwear across 5 branches: Anakapalli, Gajuwaka, Chodavaram, Atchutapuram & Yellamanchili.",
  keywords: [
    "MBR Fashion Hub",
    "M Bhupathi Raj",
    "Anakapalli mens wear",
    "Gajuwaka mens fashion",
    "Chodavaram clothing",
    "Atchutapuram mens wear",
    "Yellamanchili fashion hub",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#9e0b22",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf9f7] text-[#141414]">
        {children}
      </body>
    </html>
  );
}
