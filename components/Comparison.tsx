import React from 'react';
import { Car, Bus, AlertTriangle, Check } from 'lucide-react';
import { TRILEMMA_DATA } from '../constants';

const Comparison = () => {
  return (
    <section id="comparison" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        
        {/* Analogy Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-red-900/30 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Bus className="w-32 h-32" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Bus className="text-red-500" /> The "Bus Ticket" (Intents/Bridges)
            </h3>
            <p className="text-gray-400 mb-6 h-20">
                You buy a ticket, but you rely on the driver (Solver/Relayer) to get you there. They know your destination, and if they stop, you're stuck.
            </p>
            <ul className="space-y-3 text-sm text-gray-500">
                <li className="flex gap-2"><AlertTriangle className="w-4 h-4 text-red-500" /> Privacy: Driver knows destination.</li>
                <li className="flex gap-2"><AlertTriangle className="w-4 h-4 text-red-500" /> Control: Dependency on 3rd party "mid-state".</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-green-900/30 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Car className="w-32 h-32" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Car className="text-green-500" /> The "Gas Station" (EIL)
            </h3>
            <p className="text-gray-400 mb-6 h-20">
                You buy gas (liquidity) and drive yourself. Once you have the gas, you are autonomous. No one can stop you or track you easily.
            </p>
             <ul className="space-y-3 text-sm text-gray-500">
                <li className="flex gap-2"><Check className="w-4 h-4 text-green-500" /> Privacy: Gas station doesn't know destination.</li>
                <li className="flex gap-2"><Check className="w-4 h-4 text-green-500" /> Control: Atomic transaction. No mid-state.</li>
            </ul>
          </div>
        </div>

        {/* Trilemma Table */}
        <div>
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white mb-4">Solving the Trilemma</h2>
                <p className="text-gray-400">Other solutions must pick two. EIL optimizes for all three.</p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-dark-border text-gray-500 text-sm uppercase tracking-wider">
                            <th className="p-4">Approach</th>
                            <th className="p-4">Privacy</th>
                            <th className="p-4">Safety (Frontrunning)</th>
                            <th className="p-4">UX (Simplicity)</th>
                            <th className="p-4 hidden md:table-cell">Detail</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-border">
                        {TRILEMMA_DATA.map((row, idx) => (
                            <tr key={idx} className={`bg-dark-card/50 ${row.highlight ? 'bg-brand-900/10 border-l-2 border-brand-500' : ''}`}>
                                <td className={`p-4 font-medium ${row.highlight ? 'text-brand-400' : 'text-white'}`}>{row.mode}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs ${row.privacy === 'High' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                                        {row.privacy}
                                    </span>
                                </td>
                                <td className="p-4">
                                     <span className={`px-2 py-1 rounded text-xs ${row.safety === 'High' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                                        {row.safety}
                                    </span>
                                </td>
                                <td className="p-4">
                                     <span className={`px-2 py-1 rounded text-xs ${row.ux === 'High' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                                        {row.ux}
                                    </span>
                                </td>
                                <td className="p-4 text-gray-400 text-sm hidden md:table-cell">
                                    {row.desc}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Comparison;