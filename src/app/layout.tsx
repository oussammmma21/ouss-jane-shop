import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Tracker from "@/components/Tracker";

const sans = Inter({ variable: "--font-sans-var", subsets: ["latin"] });
const serif = Playfair_Display({ variable: "--font-serif-var", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ouss Jane Shop | Wellness picks for everyday life",
  other: { "impact-site-verification": "e4a87c4b-51dc-4fb7-ab08-a7ac1ae0356c" },
  description: "Simple, honest picks for movement, healthy eating, sleep and daily care. Some links are affiliate links.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${serif.variable} antialiased min-h-screen flex flex-col`}>
        <div hidden dangerouslySetInnerHTML={{ __html: "<meta name='impact-site-verification' value='e4a87c4b-51dc-4fb7-ab08-a7ac1ae0356c'>" }} />
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}" }} />
        <Tracker />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
