import React from 'react';
import { CORE_VALUES } from '../constants';

const Features = () => {
  return (
    <section id="vision" className="py-24 bg-dark-bg relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Vision</h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            We want the UX of a single chain, the security of Ethereum, and the scalability of the L2 ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_VALUES.map((value, index) => {
            const Icon = value.icon;
            return (
              <div 
                key={index} 
                className="p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-brand-500/30 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-lg bg-dark-surface border border-dark-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${value.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;