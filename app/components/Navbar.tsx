"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md"
          : "bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO + BRAND */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo1.png"
            alt="Sruvam Advisors Logo"
            width={60}
            height={60}
          />
          <div className="leading-tight">
            <p className="font-semibold text-lg text-blue-600 hover:text-blue-700 transition-colors duration-200">
              SREE SRUVAM ADVISORS
            </p>
            <p className="text-xs text-gray-500">Compliance Made Simple</p>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-700">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <Link href="/services" className="hover:text-blue-600 transition">Services</Link>
          <Link href="/contact" className="hover:text-blue-600 transition">Contact</Link>
        </div>

        {/* CTA BUTTON */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow hover:scale-105 transition"
          >
            Book Consultation
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-gray-700 text-2xl font-bold"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 space-y-4 bg-white shadow animate-slide-down">
          <Link href="/" onClick={() => setMenuOpen(false)} className="block hover:text-blue-600 transition">
            Home
          </Link>
          <Link href="/services" onClick={() => setMenuOpen(false)} className="block hover:text-blue-600 transition">
            Services
          </Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="block hover:text-blue-600 transition">
            Contact
          </Link>
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="block bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-3 rounded-lg shadow hover:scale-105 transition"
          >
            Book Consultation
          </Link>
        </div>
      )}
    </nav>
  );
}