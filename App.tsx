import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from './constants';
import Hero from './components/Hero';
import Features from './components/Features';
import Architecture from './components/TechnicalArchitecture';
import Comparison from './components/Comparison';
import UseCases from './components/UseCases';
import Footer from './components/Footer';
import { Menu, X } from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-brand-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-bg/80 backdrop-blur-md border-b border-dark-border' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tighter text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center font-mono text-sm">
              EIL
            </div>
            Protocol
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="px-4 py-2 rounded-md bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors">
              Documentation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-dark-bg border-b border-dark-border px-6 py-4 space-y-4">
             {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="block text-sm font-medium text-gray-300 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      <main>
        <Hero />
        <Features />
        <Architecture />
        <Comparison />
        <UseCases />
      </main>

      <Footer />
    </div>
  );
};

export default App;