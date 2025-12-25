import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const benefits = [
  "Seamless Brand Integration",
  "Ethical AI Frameworks",
  "Real-time Performance Tracking",
  "24/7 Availability",
  "Data Privacy First",
  "Scalable Infrastructure"
];

export function WhyUs() {
  return (
    <section id="why-plx" className="py-24 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 text-sm font-medium mb-6">
              Why PLX Marketing?
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
              We Don't Just Use AI. <br />
              <span className="text-neutral-500">We Integrate It Responsibly.</span>
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
              Many agencies slap a generic chatbot on your site and call it a day. We build custom AI solutions that understand your business, respect your brand voice, and actually drive revenue—without compromising on trust.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual (Placeholder for now, using a stylized abstract representation) */}
          <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-20 blur-2xl"></div>
             <div className="relative rounded-2xl bg-neutral-900 border border-neutral-800 p-8 shadow-2xl overflow-hidden">
                {/* Abstract UI representation */}
                <div className="space-y-6">
                   <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                      <div className="flex items-center space-x-3">
                         <div className="h-10 w-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-500">
                            <span className="font-bold">AI</span>
                         </div>
                         <div>
                            <div className="h-2 w-24 bg-neutral-800 rounded mb-2"></div>
                            <div className="h-2 w-16 bg-neutral-800 rounded"></div>
                         </div>
                      </div>
                      <div className="h-8 w-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 text-xs font-bold">
                         +145% ROI
                      </div>
                   </div>
                   
                   <div className="space-y-3">
                      <div className="flex gap-4">
                         <div className="w-1/2 p-4 rounded-lg bg-neutral-800/50 border border-neutral-700">
                            <div className="h-2 w-12 bg-neutral-700 rounded mb-2"></div>
                            <div className="text-2xl font-bold text-white">2.4s</div>
                            <div className="text-xs text-neutral-500 mt-1">Avg. Response Time</div>
                         </div>
                         <div className="w-1/2 p-4 rounded-lg bg-neutral-800/50 border border-neutral-700">
                            <div className="h-2 w-12 bg-neutral-700 rounded mb-2"></div>
                            <div className="text-2xl font-bold text-white">98%</div>
                            <div className="text-xs text-neutral-500 mt-1">Resolution Rate</div>
                         </div>
                      </div>
                      <div className="p-4 rounded-lg bg-neutral-800/50 border border-neutral-700">
                         <div className="flex justify-between mb-2">
                            <div className="h-2 w-20 bg-neutral-700 rounded"></div>
                            <div className="h-2 w-8 bg-neutral-700 rounded"></div>
                         </div>
                         <div className="w-full bg-neutral-800 rounded-full h-2">
                           <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
