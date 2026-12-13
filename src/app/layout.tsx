import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import Nav from "@/components/Nav";
import NavActive from "@/components/NavActive";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const sans = Jost({ subsets: ["latin"], variable: "--font-jost" });

export const metadata: Metadata = {
  title: "Glory · Full-stack developer for founders and agencies",
  description:
    "I build web apps, AI tools and interactive products for startup founders and agencies. Careful design, clean, scalable code, and a developer who actually cares.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll>
          <Cursor />
          <Suspense fallback={<Nav />}>
            <NavActive />
          </Suspense>
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}