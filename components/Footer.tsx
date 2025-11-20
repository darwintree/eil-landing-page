import React from 'react';
import { Github, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-bg border-t border-dark-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-xl font-bold text-white tracking-tight">EIL Protocol</span>
            <p className="text-gray-500 text-sm mt-2">Trustless cross-L2 interoperability.</p>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Spec</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Research</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-dark-border/50 text-center text-xs text-gray-600">
            © {new Date().getFullYear()} Ethereum Interop Layer. Open Source.
        </div>
      </div>
    </footer>
  );
};

export default Footer;