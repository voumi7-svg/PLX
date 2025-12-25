"use client";

import React from 'react';
import { Button } from '../ui/Button';
import { ArrowRight } from 'lucide-react';
import { useDemoModal } from '@/context/DemoModalContext';

export function CTA() {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="py-24 bg-white dark:bg-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
          <div className="absolute right-0 bottom-0 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent dark:from-blue-900/10 dark:to-transparent"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
          Ready to Future-Proof Your Business?
        </h2>
        <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-10">
          Join the forward-thinking companies using PLX Marketing to scale intelligently. Schedule a free consultation to see how we can help.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={openDemoModal}>
            Book a Free Consultation
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg">
            View Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
}
