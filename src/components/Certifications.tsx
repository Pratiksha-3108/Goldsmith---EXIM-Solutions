import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileCheck, Landmark, Building2, BadgeCheck, ScrollText, ClipboardCheck } from 'lucide-react';

const CERTIFICATIONS = [
  { name: "GST", icon: <ShieldCheck size={32} /> },
  { name: "APEDA", icon: <FileCheck size={32} /> },
  { name: "FIEO", icon: <Landmark size={32} /> },
  { name: "MSME", icon: <Building2 size={32} /> },
  { name: "RCMC", icon: <BadgeCheck size={32} /> },
  { name: "ECGC", icon: <ScrollText size={32} /> },
  { name: "IEC code", icon: <ClipboardCheck size={32} /> }
];

const Certifications = () => {
  return (
    <section className="py-24 bg-black border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Our Credentials</span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase font-corsiva">Certifications</h2>
        </div>
      </div>

      <div className="relative flex">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-8 whitespace-nowrap"
        >
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-8">
              {CERTIFICATIONS.map((cert) => (
                <div 
                  key={`${i}-${cert.name}`} 
                  className="flex items-center justify-center px-12 py-12 bg-zinc-900/30 border border-white/5 rounded-2xl text-zinc-400 hover:border-primary/50 hover:text-primary transition-all duration-500 cursor-default min-w-[140px] group"
                >
                  <div className="text-zinc-500 group-hover:text-primary transition-colors duration-500">
                    {cert.icon}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
