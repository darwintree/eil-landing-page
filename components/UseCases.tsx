import React from 'react';
import { ArrowRight } from 'lucide-react';
import { USE_CASES } from '../constants';

const UseCases = () => {
  return (
    <section id="use-cases" className="py-24 bg-dark-surface border-t border-dark-border">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 text-center">Common Use Cases</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {USE_CASES.map((useCase, index) => (
                <div key={index} className="bg-dark-card border border-dark-border p-6 rounded-xl flex flex-col h-full hover:bg-dark-card/80 transition-colors">
                    <div className="text-xs text-brand-500 font-mono mb-4 uppercase tracking-wider">{useCase.action}</div>
                    <h3 className="text-xl font-bold text-white mb-4">{useCase.title}</h3>
                    <p className="text-gray-400 mb-8 flex-grow">{useCase.desc}</p>
                    
                    <div className="mt-auto pt-6 border-t border-dark-border">
                        <div className="flex items-center justify-between text-sm font-medium">
                            <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300">{useCase.from}</span>
                            <ArrowRight className="w-4 h-4 text-gray-600" />
                            <span className="px-3 py-1 rounded-full bg-brand-900/30 text-brand-400 border border-brand-500/30">{useCase.to}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-24 bg-gradient-to-r from-brand-900/20 to-purple-900/20 rounded-2xl p-12 text-center border border-brand-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">Start Building with EIL</h3>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                Whether you are building a wallet, a dapp, or looking to become a Crosschain Liquidity Provider (XLP).
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <button className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-lg transition-colors">
                    Wallet Developer Guide
                </button>
                <button className="px-6 py-3 bg-dark-surface hover:bg-gray-800 text-white font-semibold rounded-lg border border-dark-border transition-colors">
                    EIL SDK Documentation
                </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;