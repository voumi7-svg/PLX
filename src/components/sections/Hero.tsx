"use client";

import React from 'react';
import { Button } from '../ui/Button';
import { ArrowRight, Bot, ShieldCheck } from 'lucide-react';
import { useDemoModal } from '@/context/DemoModalContext';

export function Hero() {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl mix-blend-multiply dark:bg-blue-900/20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl mix-blend-multiply dark:bg-purple-900/20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl mix-blend-multiply dark:bg-pink-900/20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-sm font-medium mb-8">
          <span className="flex h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400 mr-2"></span>
          AI with Integrity
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white mb-8">
          Scale Your Business with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            Intelligent AI Solutions
          </span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-neutral-600 dark:text-neutral-300 mb-10">
          We build custom AI Mascots, Receptionists, and Marketing Analysts that integrate seamlessly into your brand—driving growth without losing the human touch.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <Button size="lg" className="group" onClick={openDemoModal}>
            Book a Demo
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="outline" size="lg">
            See How It Works
          </Button>
        </div>

        {/* What We Do / High Level */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-left">
          <div className="p-6 rounded-2xl bg-white/50 dark:bg-neutral-800/50 backdrop-blur-sm border border-neutral-200 dark:border-neutral-700">
            <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
              <Bot className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Custom AI Systems</h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm">
              Tailored AI agents that speak your brand's voice and handle complex tasks 24/7.
            </p>
          </div>
          
          <div className="p-6 rounded-2xl bg-white/50 dark:bg-neutral-800/50 backdrop-blur-sm border border-neutral-200 dark:border-neutral-700">
            <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Integrity First</h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm">
              We prioritize data privacy, transparency, and ethical AI deployment for your peace of mind.
            </p>
          </div>

           <div className="p-6 rounded-2xl bg-white/50 dark:bg-neutral-800/50 backdrop-blur-sm border border-neutral-200 dark:border-neutral-700">
            <div className="h-10 w-10 rounded-lg bg-pink-100 dark:bg-pink-900/50 flex items-center justify-center text-pink-600 dark:text-pink-400 mb-4">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2">Measurable ROI</h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm">
              Our AI analysts track and optimize performance to ensure every dollar is working for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
