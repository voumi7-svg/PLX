import React from 'react';
import Link from 'next/link';
import { Globe, Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Globe className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <span className="font-bold text-lg tracking-tight">PLX Marketing</span>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Integrity-driven AI solutions for modern businesses. Scaling operations without losing the human touch.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <li><Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400">AI Mascot</Link></li>
              <li><Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400">AI Receptionist</Link></li>
              <li><Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400">AI Live Chat</Link></li>
              <li><Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Marketing Analyst</Link></li>
              <li><Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400">ROAS Optimization</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <li><Link href="#why-plx" className="hover:text-blue-600 dark:hover:text-blue-400">Why PLX</Link></li>
              <li><Link href="#how-it-works" className="hover:text-blue-600 dark:hover:text-blue-400">How It Works</Link></li>
              <li><Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Careers</Link></li>
              <li><Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Contact</Link></li>
              <li><Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Social / Contact */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <Link href="#" className="text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-neutral-400 hover:text-blue-700 dark:hover:text-blue-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-neutral-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-neutral-400 hover:text-blue-800 dark:hover:text-blue-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              info@plx-marketing.com<br />
              +1 (888) 414-9411
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} PLX Marketing Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
