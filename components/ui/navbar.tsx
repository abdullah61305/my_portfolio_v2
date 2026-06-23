'use client';

import { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'What I Do', href: '#what-i-do' },
    { label: 'My Work', href: '#my-work' },
    { label: 'Tech Stack', href: '#tech-stack' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d1410]/95 backdrop-blur-sm border-b border-[#6b7a5a]/30">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-inter font-bold text-[#a8e6a1]">
          AF
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-[#a8e6a1] hover:text-white transition-colors text-sm font-medium"
            >
              {link.label}
            </button>
          ))}
          <a
            href="/Abdullah-Farooq-CV.pdf"
            download="Abdullah-Farooq-CV.pdf"
            className="flex items-center gap-2 px-4 py-2 bg-[#6b7a5a] hover:bg-[#7d8f6b] text-white rounded-lg transition-colors text-sm font-medium"
          >
            <Download size={16} />
            Resume
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#a8e6a1]"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-[#6b7a5a]/30 bg-[#0d1410] p-4 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="block w-full text-left px-4 py-2 text-[#a8e6a1] hover:text-white hover:bg-[#6b7a5a]/10 rounded transition-colors"
            >
              {link.label}
            </button>
          ))}
          <a
            href="/Abdullah-Farooq-CV.pdf"
            download="Abdullah-Farooq-CV.pdf"
            className="flex items-center gap-2 px-4 py-2 bg-[#6b7a5a] hover:bg-[#7d8f6b] text-white rounded-lg transition-colors text-sm font-medium w-full justify-center"
          >
            <Download size={16} />
            Resume
          </a>
        </div>
      )}
    </nav>
  );
}
