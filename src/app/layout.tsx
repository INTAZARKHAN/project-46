import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "IK Global Digital",
  description: "Enterprise-class digital craftsmanship with innovation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-10">{children}</main>
        <footer className="bg-gray-900 text-white text-center py-6 text-sm">
          <p>
            © {new Date().getFullYear()} Intazar Khan — Empowering Digital
            Futures
          </p>
        </footer>
      </body>
    </html>
  );
}
