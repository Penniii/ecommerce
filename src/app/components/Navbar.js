"use client";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 w-full bg-primary-900 text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-lg font-bold flex items-center gap-2">
          👕 <span className="text-secondary">E-Pakaian</span>
        </div>

        {/* Menu Desktop */}
        <div className="hidden md:flex gap-6">
          <a href="#" className="hover:text-secondary transition">Home</a>
          <a href="/produk" className="hover:text-secondary transition">Produk</a>
          <a href="#" className="hover:text-secondary transition">Tentang</a>
          <a href="#" className="hover:text-secondary transition">Kontak</a>
        </div>

        {/* Hamburger Mobile */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-primary-800 px-6 py-4 flex flex-col gap-4">
          <a href="#" className="hover:text-secondary transition">Home</a>
          <a href="/produk" className="hover:text-secondary transition">Produk</a>
          <a href="#" className="hover:text-secondary transition">Tentang</a>
          <a href="#" className="hover:text-secondary transition">Kontak</a>
        </div>
      )}
    </nav>
  );
}