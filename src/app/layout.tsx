import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prasad Gollu | Fullstack Software Engineer",
  description: "Personal engineering portfolio, projects showcase, and technical blog built with Next.js and Markdown CMS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900">
        <div>
          <Navbar />
          <main className="max-w-5xl mx-auto px-4 sm:px-6">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
