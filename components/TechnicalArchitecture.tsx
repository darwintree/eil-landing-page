import React, { useState } from 'react';
import { Layers, Database, ArrowRightLeft, Code2, CheckCircle2, Lock, GitMerge } from 'lucide-react';

const Architecture = () => {
  const [activeTab, setActiveTab] = useState<'userops' | 'paymaster'>('userops');

  return (
    <section id="architecture" className="py-24 bg-dark-surface border-y border-dark-border relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-brand-500 font-mono mb-2">UNDER THE HOOD</div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">How EIL Works</h2>
          </div>
          <div className="flex mt-6 md:mt-0 space-x-2 bg-dark-card p-1 rounded-lg border border-dark-border">
            <button 
              onClick={() => setActiveTab('userops')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'userops' ? 'bg-brand-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              Multichain UserOps
            </button>
            <button 
              onClick={() => setActiveTab('paymaster')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'paymaster' ? 'bg-brand-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              CrossChain Paymaster
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Diagram Visualization */}
          <div className="bg-dark-bg rounded-2xl border border-dark-border p-8 relative min-h-[400px] flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-900/20 via-dark-bg to-dark-bg"></div>
            
            {activeTab === 'userops' ? (
              <div className="relative w-full max-w-md space-y-4">
                {/* Merkle Tree Visualization */}
                <div className="flex justify-center mb-8">
                  <div className="bg-purple-900/30 border border-purple-500/50 p-4 rounded-xl text-center w-48">
                    <div className="text-xs text-purple-300 mb-1 font-mono">MERKLE ROOT</div>
                    <div className="text-white font-bold text-sm flex items-center justify-center gap-2">
                        <Lock className="w-4 h-4" /> 
                        Signed Once
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-16 left-1/2 w-0.5 h-8 bg-gray-700 -translate-x-1/2"></div>
                <div className="absolute top-[5.5rem] left-[20%] right-[20%] h-0.5 bg-gray-700"></div>
                <div className="absolute top-[5.5rem] left-[20%] w-0.5 h-4 bg-gray-700"></div>
                <div className="absolute top-[5.5rem] right-[20%] w-0.5 h-4 bg-gray-700"></div>

                <div className="grid grid-cols-2 gap-8 pt-4">
                    <div className="bg-dark-card border border-gray-800 p-4 rounded-xl relative group hover:border-brand-500/50 transition-colors">
                        <div className="absolute -top-2 -left-2 bg-blue-600 text-xs px-2 py-0.5 rounded text-white">Chain A</div>
                        <div className="text-gray-300 text-sm font-mono">UserOp A</div>
                        <div className="mt-2 text-xs text-gray-500">Sent to Bundler</div>
                    </div>
                    <div className="bg-dark-card border border-gray-800 p-4 rounded-xl relative group hover:border-brand-500/50 transition-colors">
                        <div className="absolute -top-2 -left-2 bg-green-600 text-xs px-2 py-0.5 rounded text-white">Chain B</div>
                        <div className="text-gray-300 text-sm font-mono">UserOp B</div>
                        <div className="mt-2 text-xs text-gray-500">Sent to Bundler</div>
                    </div>
                </div>
                
                <div className="mt-8 text-center text-sm text-gray-400 bg-dark-card/50 p-3 rounded-lg border border-dark-border">
                    Wallet generates multiple UserOps, signs the Merkle root. Chains verify the branch + root signature.
                </div>
              </div>
            ) : (
              <div className="relative w-full max-w-md">
                  {/* Atomic Swap Flow */}
                  <div className="space-y-4">
                      <div className="flex items-center justify-between bg-dark-card border border-dark-border p-4 rounded-xl">
                          <div className="text-sm text-gray-300">Alice (User)</div>
                          <div className="h-px bg-gray-700 flex-1 mx-4"></div>
                          <div className="text-sm text-gray-300">XLP (Provider)</div>
                      </div>
                      
                      <div className="relative pl-8 border-l-2 border-dashed border-gray-800 space-y-6">
                          <div className="relative">
                              <div className="absolute -left-[2.3rem] top-1 w-4 h-4 rounded-full bg-brand-500"></div>
                              <div className="bg-blue-900/20 border border-blue-800/50 p-3 rounded-lg">
                                  <div className="text-xs text-blue-400 font-bold mb-1">CHAIN A</div>
                                  <div className="text-sm text-gray-300">Alice locks funds & requests voucher</div>
                              </div>
                          </div>

                          <div className="relative">
                             <div className="absolute -left-[2.3rem] top-1 w-4 h-4 rounded-full bg-yellow-500"></div>
                              <div className="bg-yellow-900/10 border border-yellow-800/50 p-3 rounded-lg">
                                  <div className="text-xs text-yellow-400 font-bold mb-1">OFF-CHAIN</div>
                                  <div className="text-sm text-gray-300">Reverse Dutch Auction for fees</div>
                              </div>
                          </div>

                          <div className="relative">
                              <div className="absolute -left-[2.3rem] top-1 w-4 h-4 rounded-full bg-green-500"></div>
                              <div className="bg-green-900/20 border border-green-800/50 p-3 rounded-lg">
                                  <div className="text-xs text-green-400 font-bold mb-1">CHAIN B</div>
                                  <div className="text-sm text-gray-300">XLP provides voucher, pays gas for Alice</div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
            )}
          </div>

          {/* Description Text */}
          <div className="space-y-8">
            {activeTab === 'userops' ? (
              <>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <GitMerge className="text-brand-500" />
                    ERC-4337 Multichain Logic
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    Instead of signing N times, EIL wallets generate multiple UserOps and sign a single authorization on a Merkle root.
                    The validation module on each chain verifies membership in the tree.
                  </p>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 mt-1 shrink-0" />
                    <span className="text-gray-300">Supports hardware wallets (1 signature).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 mt-1 shrink-0" />
                    <span className="text-gray-300">Logic runs locally on user device (no blackbox servers).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 mt-1 shrink-0" />
                    <span className="text-gray-300">Compatible with upcoming EIP-7701.</span>
                  </li>
                </ul>
              </>
            ) : (
              <>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <ArrowRightLeft className="text-brand-500" />
                    Atomic Swaps via Paymasters
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    CrossChainPaymaster acts as a permissionless liquidity hub. XLPs (Crosschain Liquidity Providers) stake on L1 to guarantee honesty.
                  </p>
                </div>
                 <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 mt-1 shrink-0" />
                    <span className="text-gray-300"><strong>Reverse Dutch Auction:</strong> Ensures users pay the lowest market fee for bridging.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 mt-1 shrink-0" />
                    <span className="text-gray-300"><strong>Trustless Disputes:</strong> Funds are secured by L1 stakes. If an XLP cheats, they get slashed via L1 proof.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 mt-1 shrink-0" />
                    <span className="text-gray-300"><strong>Zero Latency:</strong> No waiting for L2 finality or messaging bridges for the happy path.</span>
                  </li>
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;