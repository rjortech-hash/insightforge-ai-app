import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import PageTransition from "../components/PageTransition"; // optional, for animations

// Load fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata for SEO
export const metadata = {
  title: "InsightForge AI | RjoRTech",
  description: "AI-powered text analysis and insights platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Navbar visible on all pages */}
        <Navbar />

        {/* Optional: smooth page transitions */}
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}


