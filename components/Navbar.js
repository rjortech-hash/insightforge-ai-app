import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-lg z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-semibold gradient-text">
            InsightForge AI
          </Link>

          <div className="flex gap-6 items-center">
            <Link href="/products" className="text-white hover:text-purple-400 transition-colors">
              Products
            </Link>
            <Link href="/pricing" className="text-white hover:text-purple-400 transition-colors">
              Pricing
            </Link>
            <Link
              href="/login"
              className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-full text-white font-semibold hover:scale-105 transition-transform"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
