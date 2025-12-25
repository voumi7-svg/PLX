"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '../ui/Button';
import { useDemoModal } from '@/context/DemoModalContext';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openDemoModal } = useDemoModal();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Globe className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <span className="font-bold text-xl tracking-tight">PLX Marketing</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#services" className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors">
              Services
            </Link>
            <Link href="#why-plx" className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors">
              Why Us
            </Link>
            <Link href="#how-it-works" className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors">
              Process
            </Link>
            <Button variant="primary" size="sm" onClick={openDemoModal}>
              Book a Demo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-black border-b border-neutral-200 dark:border-neutral-800">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link 
              href="#services" 
              className="block px-3 py-2 text-base font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link 
              href="#why-plx" 
              className="block px-3 py-2 text-base font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Why Us
            </Link>
            <Link 
              href="#how-it-works" 
              className="block px-3 py-2 text-base font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Process
            </Link>
            <div className="pt-4">
              <Button fullWidth onClick={() => { setIsOpen(false); openDemoModal(); }}>
                Book a Demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
