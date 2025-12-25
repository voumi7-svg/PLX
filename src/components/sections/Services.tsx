import React from 'react';
import { User, Phone, MessageSquare, BarChart3, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: User,
    title: "AI Mascot",
    description: "A brand-aligned digital personality that engages with your audience, embodying your company's voice and values consistently.",
    color: "blue"
  },
  {
    icon: Phone,
    title: "AI Receptionist",
    description: "Handle inbound calls, booking, and inquiries 24/7 with a natural-sounding AI that ensures no lead is ever missed.",
    color: "indigo"
  },
  {
    icon: MessageSquare,
    title: "AI Live Chat",
    description: "Instant, intelligent support on your website and apps. Resolve queries instantly and escalate complex issues when needed.",
    color: "purple"
  },
  {
    icon: BarChart3,
    title: "Marketing Analyst",
    description: "Deep-dive data analysis that tracks campaigns across channels, providing actionable insights without the manual spreadsheet work.",
    color: "pink"
  },
  {
    icon: TrendingUp,
    title: "ROAS Optimization",
    description: "AI-driven adjustments to your ad spend in real-time, maximizing returns and cutting waste across all platforms.",
    colorClass: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400"
  }
];

const colorMap = {
  blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
  indigo: "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400",
  purple: "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
  pink: "bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400",
  emerald: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400"
} as const;

export function Services() {
  return (
    <section id="services" className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Comprehensive AI Ecosystem
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            From customer-facing personalities to backend intelligence, we provide the full stack of AI tools to modern businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-6 ${colorMap[service.color as keyof typeof colorMap]}`}>
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
