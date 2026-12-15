import "./globals.css";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import BgDecor from "@/app/components/BgDecor";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "aki-warmup",
  description: "Simple to-do lists",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={grotesk.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <BgDecor />
        {children}
      </body>
    </html>
  );
}