import React from 'react';
import { Search, PenTool, Zap, BarChart } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: "1. Discover",
    description: "We analyze your business goals, target audience, and current bottlenecks to identify where AI can have the biggest impact."
  },
  {
    icon: PenTool,
    title: "2. Build",
    description: "Our team designs custom AI agents and models tailored to your brand voice, training them on your specific data and guidelines."
  },
  {
    icon: Zap,
    title: "3. Integrate",
    description: "We deploy the solutions seamlessly into your existing workflows, websites, and communication channels with zero downtime."
  },
  {
    icon: BarChart,
    title: "4. Optimize",
    description: "We don't just set it and forget it. We continuously monitor performance, refining the AI to maximize ROI and efficiency."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            From Concept to Integration
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Our streamlined process ensures a smooth transition to AI-enhanced operations.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-neutral-200 dark:bg-neutral-800 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white dark:bg-neutral-800 border-4 border-neutral-50 dark:border-neutral-900 shadow-lg flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
