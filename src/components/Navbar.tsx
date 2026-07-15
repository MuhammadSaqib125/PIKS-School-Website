"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3 text-2xl font-bold tracking-tight">
              {/* Replace with actual logo image later */}
              <div className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden">
                <img src="/images/logo.png" alt="PiKS Logo" className="object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              </div>
              PiKS Academy
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-gray-100 hover:text-white hover:underline underline-offset-4 transition-all font-medium"
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="https://eduportal.nitesstudios.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="ml-4 px-5 py-2.5 rounded-md border-2 border-accent text-white hover:bg-accent transition-colors font-semibold shadow-sm"
            >
              Admin Portal
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-200 hover:text-white p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-900 border-t border-blue-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-100 hover:text-white hover:bg-blue-800 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="https://eduportal.nitesstudios.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block mt-4 px-3 py-3 text-center rounded-md border border-accent text-white hover:bg-accent font-medium mx-2 transition-colors"
            >
              Admin Portal
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
