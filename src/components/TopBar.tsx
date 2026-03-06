import React from 'react';
import { Phone, Mail } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-zinc-950 text-zinc-400 py-2 border-b border-white/5 text-[10px] md:text-xs font-bold uppercase tracking-widest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex gap-6">
          <a href="tel:+918766926571" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Phone size={14} className="text-primary" />
            <span>+91 87669 26571</span>
          </a>
          <a href="mailto:contact@goldsmith.org.in" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail size={14} className="text-primary" />
            <span>contact@goldsmith.org.in</span>
          </a>
        </div>
        <div className="hidden sm:block">
          <span>One roof, end-to-end solution for all EXIM needs</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
