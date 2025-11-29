"use client";

import Link from "next/link";

export default function MenuBar() {
  return (
    <nav className="backdrop-blur-md bg-gradient-to-r from-purple-700/40 via-indigo-600/40 to-blue-700/40 border-b border-white/20 shadow-lg h-14 flex items-center px-8 gap-10 text-white select-none">
      <span className="text-lg font-semibold tracking-wide bg-gradient-to-r from-pink-300 via-purple-200 to-blue-300 text-transparent bg-clip-text drop-shadow-md">
        ✧ Chakra Field
      </span>

      <div className="flex items-center gap-6 text-sm">
        <Link href="/" className="transition-all hover:text-pink-300 hover:drop-shadow-[0_0_8px_rgba(255,150,255,0.7)]">
          Home
        </Link>
        <Link href="/visualization" className="transition-all hover:text-purple-300 hover:drop-shadow-[0_0_8px_rgba(200,100,255,0.7)]">
          Visualization
        </Link>
        <Link href="/about" className="transition-all hover:text-blue-300 hover:drop-shadow-[0_0_8px_rgba(100,150,255,0.7)]">
          About
        </Link>
      </div>
    </nav>
  );
}