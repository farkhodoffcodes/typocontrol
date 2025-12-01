import React from 'react';
import { NavItem, Page } from '../types';

const navItems: NavItem[] = [
  { label: 'FEATURES', page: 'features' },
  { label: 'GALLERY', page: 'gallery' },
  { label: 'SPECS', page: 'specs' },
  { label: 'SUPPORT', page: 'support' },
  { label: 'CONTACT', page: 'contact' },
];

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] flex items-center justify-between px-6 py-6 md:px-12 bg-gradient-to-b from-black via-black/90 to-transparent backdrop-blur-sm">
      {/* Logo */}
      <div 
        className="text-3xl font-bold tracking-tighter text-white cursor-pointer hover:opacity-80 transition-opacity"
        onClick={() => onNavigate('home')}
      >
        a.
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-8">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onNavigate(item.page)}
            className={`text-xs font-medium transition-colors tracking-widest ${
              currentPage === item.page ? 'text-white' : 'text-gray-500 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* CTA Button */}
      <div>
        <button 
          className="bg-[#1a1a1a] hover:bg-[#333] text-white text-xs font-bold py-3 px-6 rounded-full border border-gray-800 transition-all tracking-wider uppercase"
          onClick={() => onNavigate('contact')}
        >
          Pre Order Now
        </button>
      </div>
    </nav>
  );
};