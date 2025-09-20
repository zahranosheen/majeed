import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Elegant Ladies Bags",
  description: "Stylish and trendy ladies bags collection",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-pink-50">
        {/* Navbar */}
        <header className="bg-pink-700 text-white p-4">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Ladies Bags</h1>
            <div className="space-x-6">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <Link href="/about" className="hover:underline">
                About
              </Link>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </div>
          </nav>
        </header>

        {/* Page Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-pink-700 text-white text-center p-4 mt-6">
          <p>© {new Date().getFullYear()} Elegant Ladies Bags. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
