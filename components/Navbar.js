import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full py-4 px-6 flex items-center justify-between">
      
      <div className="flex items-center gap-3">
        <div className="text-2xl font-bold">NEXORA</div>
        <div className="text-sm text-gray-400">AI Signals</div>
      </div>

      <div className="flex items-center gap-6">
        <Link href="/" className="hover:underline">
          Home
        </Link>

        <span className="cursor-not-allowed opacity-60">
          Signals
        </span>

        <Link href="/news" className="hover:underline">
          News
        </Link>

        <Link href="/about" className="hover:underline">
          About
        </Link>
      </div>

    </nav>
  );
}
