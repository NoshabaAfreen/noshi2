import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Next.js 15 Project",
  description: "Simple Next.js 15 + Tailwind Project",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md flex justify-between items-center">
          <h1 className="text-xl font-bold">My Next App</h1>
          <nav className="space-x-6">
            <a href="/" className="hover:underline">
              Home
            </a>
            <a href="/about" className="hover:underline">
              About
            </a>
            <a href="/contact" className="hover:underline">
              Contact
            </a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6 min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="p-4 text-center bg-gray-200 text-gray-600">
          © 2025 My Next App | All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
