import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sans = Inter({ variable: "--font-sans-var", subsets: ["latin"] });
const serif = Playfair_Display({ variable: "--font-serif-var", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ouss Jane Shop | Wellness picks for everyday life",
  description: "Simple, honest picks for movement, healthy eating, sleep and daily care. Some links are affiliate links.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* TEMP: AvantLink site verification, remove once verified */}
        <script type="text/javascript" src="http://classic.avantlink.com/affiliate_app_confirm.php?mode=js&authResponse=49fc3d7f8690500ca3564111693bb9e57a1f6fa8"></script>
      </head>
      <body className={`${sans.variable} ${serif.variable} antialiased min-h-screen flex flex-col`}>
        {/* TEMP: AvantLink verification, remove once verified */}
        <div hidden dangerouslySetInnerHTML={{ __html: '<!-- http://classic.avantlink.com/affiliate_app_confirm.php?mode=js&authResponse=49fc3d7f8690500ca3564111693bb9e57a1f6fa8 --><script type="text/javascript" src="http://classic.avantlink.com/affiliate_app_confirm.php?mode=js&authResponse=49fc3d7f8690500ca3564111693bb9e57a1f6fa8"></script>' }} />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
