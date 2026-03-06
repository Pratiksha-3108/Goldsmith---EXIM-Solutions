/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight, 
  Globe, 
  TrendingUp, 
  GraduationCap, 
  ArrowRight,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ExternalLink,
  Gem
} from 'lucide-react';
import TopBar from './components/TopBar';
import Certifications from './components/Certifications';
import ServiceDetail from './pages/ServiceDetail';

// --- Scroll to Hash Helper ---
const ScrollToHash = () => {
  const { hash } = useLocation();

  React.useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash]);

  return null;
};

// --- Types ---
interface NavItem {
  label: string;
  href: string;
}

// --- Constants ---
const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/#about' },
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'Contact', href: '/#contact' },
];

const EXPORTS = [
  'Agro Products', 'Indian Spices', 'Fresh vegetables', 'Food grains and millets',
  'Oil extracts', 'Processed food products', 'Dehydrated and frozen vegetables',
  'Surgical Items', 'Exotic food products', 'Mouth freshener'
];

const IMPORTS = [
  'Wide range of cosmetics products', 'Electronic items and components',
  'Industrial and automotive spares', 'Gym and fitness equipments',
  'Toys and lifestyle products'
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-black/95 backdrop-blur-sm border-b border-white/5 top-0">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src="/src/assets/logo.jpeg" 
                alt="Goldsmith Logo" 
                className="h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback to Globe if image fails to load
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.classList.add('text-primary');
                }}
              />
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-10">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-xs font-bold text-gray-400 hover:text-primary transition-colors uppercase tracking-[0.2em]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-primary"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-b border-white/10"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-sm font-bold text-gray-300 hover:text-primary uppercase tracking-widest border-b border-white/5"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const titleLines = [
    "Goldsmith EXIM Solutions"
  ];

  const services = [
    {
      id: "1",
      title: "Direct Export Import",
      slug: "direct-export-import",
      image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800",
      description: "We are a global direct exporter and importer of commodities and goods, executing international trade transactions with precision and reliability. We also undertake project-based shipments tailored to our clients’ specific requirements, ensuring seamless coordination from sourcing to final delivery."
    },
    {
      id: "2",
      title: "Business Transformation partner",
      slug: "business-transformation",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
      description: "We act as a Business Transformation Partner, helping companies build and scale their import–export business with complete operational support. Our end-to-end EXIM solutions manage the entire trade lifecycle—from sourcing and buyer development to documentation, compliance, and logistics—allowing clients to focus on growth while we handle execution."
    },
    {
      id: "3",
      title: "Corporate training and development program",
      slug: "corporate-training",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
      description: "We provide specialized training programs for industry professionals, students, and aspiring entrepreneurs who want to start or scale their import–export business. We have successfully trained 150+ individuals through our structured learning ecosystem."
    }
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-start bg-black overflow-hidden pt-40 pb-20">
      <div className="absolute inset-0 opacity-30">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
          alt="Logistics Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center mb-16">
        <div className="space-y-4 mb-8">
          {titleLines.map((line, lineIndex) => (
            <div key={lineIndex} className="flex justify-center">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.2 + (lineIndex * 0.3),
                  ease: "easeOut" 
                }}
                className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-tight uppercase whitespace-nowrap font-sans"
              >
                {line}
              </motion.span>
            </div>
          ))}
        </div>

        <div className="overflow-hidden mb-6">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-primary font-corsiva text-xl md:text-2xl tracking-wide">
              One roof, end-to-end solution for all EXIM needs
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <p className="text-[10px] md:text-xs text-white/70 max-w-4xl mx-auto font-medium leading-relaxed tracking-[0.2em] uppercase mb-12 whitespace-nowrap">
            Direct Export Import | Business transformer partner | Corporate training and development Hub
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
        >
          <Link to="/#portfolio" className="group relative bg-primary text-black px-10 py-4 font-bold uppercase tracking-widest overflow-hidden transition-all text-[10px] rounded-full">
            <span className="relative z-10">Explore Portfolio</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </Link>
          <Link to="/#contact" className="group text-white px-10 py-4 font-bold uppercase tracking-widest border-2 border-primary/20 hover:border-primary transition-all flex items-center gap-2 text-[10px] rounded-full">
            Get In Touch <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase font-corsiva">Product Portfolio</h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
        </motion.div>
      </div>

      {/* Vertical Service Boxes */}
      <div id="portfolio" className="relative z-10 max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 w-full scroll-mt-24">
        {services.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 + (idx * 0.2) }}
            className="group bg-zinc-900/80 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden flex flex-col shadow-2xl hover:border-primary/30 transition-all duration-500"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow bg-white">
              <div className="mb-4">
                <span className="text-primary font-black text-lg mr-2">{service.id}.</span>
                <h3 className={`text-xl font-black text-black uppercase tracking-tight inline font-sans ${idx === 2 ? 'whitespace-nowrap' : ''}`}>
                  {service.title}
                </h3>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed mb-8 flex-grow font-medium">
                {service.description}
              </p>
              <Link 
                to={`/service/${service.slug}`}
                className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest text-[10px] hover:text-black transition-colors group/btn"
              >
                Read More <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[8px] uppercase tracking-[0.5em] text-primary font-bold">Scroll</span>
        <motion.div 
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-primary to-transparent"
        ></motion.div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="py-32 bg-black text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
        <div>
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block"> Our Vision </span>
          <h2 className="text-4xl md:text-5xl font-black mb-10 tracking-tighter leading-tight text-white uppercase font-corsiva">Simplifying Global Trade</h2>
          <div className="space-y-6 text-zinc-400 leading-relaxed text-base font-light">
            <p>
              Goldsmith EXIM Solutions is a global import–export company engaged in the direct trading of commodities and goods, executing international transactions with reliability and structured execution. We also undertake project-based shipments tailored to client requirements—managing everything from supplier sourcing to final delivery with close coordination at every stage.
            </p>
            <p>
              As a Business Transformation Partner, we support companies in building and scaling their import–export operations. Our end-to-end EXIM solutions cover the complete trade lifecycle, including product sourcing, buyer development, negotiations, documentation, compliance, and logistics—allowing businesses to focus on growth while we manage execution.
            </p>
            <p>
              We also run corporate training and development programs designed for industry professionals, students, and aspiring entrepreneurs looking to enter or expand in global trade. Through our structured learning ecosystem, we have trained 150+ individuals with practical, execution-focused EXIM knowledge.
            </p>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors"></div>
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000" 
            alt="Global Trade" 
            className="relative rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-10 -left-10 bg-zinc-900 border border-primary/20 p-10 text-white max-w-xs hidden lg:block shadow-2xl backdrop-blur-md">
            <p className="font-bold italic text-2xl leading-tight font-corsiva text-primary">
              "One-roof, end-to-end solution for all EXIM needs."
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-zinc-900/50 p-10 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Vishal Ambilwade</h3>
              <p className="text-primary font-bold text-xs uppercase tracking-widest">Founder & CEO</p>
            </div>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-primary transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed font-light">
            Brings 16+ years of international trade experience. Having led EXIM functions at Sterlite, Endurance Technologies, and MAN Diesel, he adds deep operational understanding, global shipment exposure, and regulatory expertise to the organization’s foundation.
          </p>
        </div>

        <div className="bg-zinc-900/50 p-10 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Vinayak Kulthe</h3>
              <p className="text-primary font-bold text-xs uppercase tracking-widest">Co-Founder</p>
            </div>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-primary transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed font-light">
            Focuses on execution systems, automation, and data-driven trade processes. He works on building structured workflows and integrating technology to make operations more efficient and measurable. Founder of Ashwa Capital and involved in business development at Sock8.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const ServiceCard = ({ image, title, description, slug }: any) => (
  <motion.div 
    whileHover={{ y: -20 }}
    className="bg-zinc-900/40 backdrop-blur-sm border border-white/5 hover:border-primary/30 transition-all group relative overflow-hidden rounded-3xl flex flex-col h-full shadow-2xl"
  >
    <div className="aspect-[3/4] overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 opacity-40 group-hover:opacity-100 scale-110 group-hover:scale-100"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>
      
      <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="text-2xl md:text-3xl font-black text-primary mb-4 tracking-tighter uppercase font-corsiva leading-tight">{title}</h3>
        <p className="text-zinc-300 mb-4 leading-relaxed font-light text-sm line-clamp-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">{description}</p>
      </div>
    </div>
  </motion.div>
);

const Services = () => (
  <section id="services" className="py-32 bg-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Our Portfolio</span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase font-corsiva">Product Portfolio</h2>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-10">
        <ServiceCard 
          image="https://images.unsplash.com/photo-1494412574743-01948567613d?auto=format&fit=crop&q=80&w=800"
          title="Direct Export Import"
          slug="direct-export-import"
          description="We are a global direct exporter and importer of commodities and goods, executing international trade transactions with precision and reliability. We also undertake project-based shipments tailored to our clients’ specific requirements, ensuring seamless coordination from sourcing to final delivery."
        />
        <ServiceCard 
          image="https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=800"
          title="Business Transformation partner"
          slug="business-transformation"
          description="We act as a Business Transformation Partner, helping companies build and scale their import–export business with complete operational support. Our end-to-end EXIM solutions manage the entire trade lifecycle—from sourcing and buyer development to documentation, compliance, and logistics—allowing clients to focus on growth while we handle execution."
        />
        <ServiceCard 
          image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800"
          title="Corporate training and development program"
          slug="corporate-training"
          description="We provide specialized training programs for industry professionals, students, and aspiring entrepreneurs who want to start or scale their import–export business. We have successfully trained 150+ individuals through our structured learning ecosystem."
        />
      </div>
    </div>
  </section>
);

const Portfolio = () => (
  <section id="commodities" className="py-32 bg-zinc-950">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Product Portfolio</span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase font-corsiva">Global Trade Commodities</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-12">
          <div className="bg-zinc-900 p-12 shadow-2xl border-l-8 border-primary rounded-r-2xl border-y border-r border-white/5">
            <h3 className="text-3xl font-black mb-8 flex items-center gap-6">
              <span className="text-primary">Exports</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXPORTS.map((item) => (
                <div key={item} className="flex items-center gap-3 text-gray-400 group cursor-default">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full group-hover:scale-150 transition-transform"></div>
                  <span className="font-bold text-[11px] uppercase tracking-widest">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 p-12 shadow-2xl border-l-8 border-white rounded-r-2xl border-y border-r border-white/5">
            <h3 className="text-3xl font-black mb-8 flex items-center gap-6">
              <span className="text-white">Imports</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {IMPORTS.map((item) => (
                <div key={item} className="flex items-center gap-3 text-gray-400 group cursor-default">
                  <div className="w-1.5 h-1.5 bg-white rounded-full group-hover:scale-150 transition-transform"></div>
                  <span className="font-bold text-[11px] uppercase tracking-widest">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800" 
              alt="Global Trade" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-10 left-10">
              <div className="text-primary font-black text-5xl mb-2 tracking-tighter">GLOBAL</div>
              <div className="text-white font-black text-3xl tracking-widest uppercase">Connectivity</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Training = () => (
  <section id="training" className="py-32 bg-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-zinc-900/50 text-white p-12 md:p-20 relative overflow-hidden rounded-3xl border border-white/5 backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Training Hub</span>
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-tight uppercase font-corsiva">Bridge the Gap in Global Trade</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
              We conduct practical EXIM training programs for students, professionals, and entrepreneurs who want to start or grow in international trade.
            </p>
            <div className="space-y-4 mb-10">
              {[
                "How to find potential export–import products",
                "Product positioning & market entry strategy",
                "Negotiations with international buyers & suppliers",
                "Handling global uncertainties & trade risk",
                "Practical, end-to-end EXIM operations"
              ].map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-primary flex items-center justify-center text-white rounded-full flex-shrink-0">
                    <ChevronRight size={14} />
                  </div>
                  <span className="text-gray-300 font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="bg-zinc-900 p-8 border border-white/10 shadow-2xl rounded-2xl inline-block">
              <div className="text-5xl font-black text-primary mb-1 tracking-tighter">150+</div>
              <div className="text-sm font-black text-white uppercase tracking-[0.2em]">Professionals Trained</div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-2 bg-primary/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1000" 
                alt="Training Session" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <button className="w-full bg-primary text-white py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500 rounded-lg text-xs">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-12 tracking-tighter uppercase font-corsiva">Get in Touch</h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-zinc-900 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-500 border border-white/5 shadow-lg rounded-xl">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-black text-lg mb-2 uppercase tracking-widest text-white">Office Address</h4>
                  <p className="text-gray-400 text-base font-light">Office no 29, Ramanand Sqaure, Jatwada Road, Harsul, Ch. Sambhajinagar 431001</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-zinc-900 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-500 border border-white/5 shadow-lg rounded-xl">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-black text-lg mb-2 uppercase tracking-widest text-white">Call Us</h4>
                  <p className="text-gray-400 text-base font-light">+91 87669 26571</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-zinc-900 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-500 border border-white/5 shadow-lg rounded-xl">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-black text-lg mb-2 uppercase tracking-widest text-white">Email Us</h4>
                  <p className="text-gray-400 text-base font-light">contact@goldsmith.org.in</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 p-12 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] relative border border-white/5 rounded-3xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-primary rounded-t-3xl"></div>
            <h3 className="text-2xl font-black mb-8 tracking-tighter uppercase text-white">Send Us a Query</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-black/50 border-b-2 border-white/5 py-3 px-4 focus:border-primary outline-none transition-colors font-medium text-white rounded-t-lg text-sm"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Email</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-black/50 border-b-2 border-white/5 py-3 px-4 focus:border-primary outline-none transition-colors font-medium text-white rounded-t-lg text-sm"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Subject</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-black/50 border-b-2 border-white/5 py-3 px-4 focus:border-primary outline-none transition-colors font-medium text-white rounded-t-lg text-sm"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Message</label>
                <textarea 
                  rows={4} 
                  required
                  className="w-full bg-black/50 border-b-2 border-white/5 py-3 px-4 focus:border-primary outline-none transition-colors resize-none font-medium text-white rounded-t-lg text-sm"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-primary text-white py-5 font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500 shadow-xl rounded-xl text-xs"
              >
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-black text-white py-24 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-4 gap-20 mb-20">
        <div className="col-span-1 lg:col-span-2">
          <Link to="/" className="mb-8 block">
            <img 
              src="/src/assets/logo.jpeg" 
              alt="Goldsmith Logo" 
              className="h-16 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>
          <p className="text-zinc-500 max-w-md leading-relaxed mb-10 text-lg font-light">
            Goldsmith EXIM Solutions is a global export-import company dealing in commodities and services, along with international business consultancy and industry training.
          </p>
          <div className="flex gap-6">
            <a href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary transition-all duration-500 rounded-lg">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary transition-all duration-500 rounded-lg">
              <Twitter size={20} />
            </a>
            <a href="https://www.linkedin.com/company/goldsmith-exim-solutions" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/10 flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary transition-all duration-500 rounded-lg">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/goldsmitheximsolutions/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/10 flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary transition-all duration-500 rounded-lg">
              <Instagram size={20} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-sm font-black mb-8 uppercase tracking-[0.3em] text-white">Quick Links</h4>
          <ul className="space-y-5 text-zinc-500 font-bold text-xs uppercase tracking-widest">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="hover:text-primary transition-colors flex items-center gap-3">
                  <div className="w-1 h-1 bg-primary rounded-full"></div> {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-sm font-black mb-8 uppercase tracking-[0.3em] text-white">Contact Info</h4>
          <ul className="space-y-6 text-zinc-500">
            <li className="flex items-start gap-4">
              <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
              <span className="text-sm font-medium leading-relaxed">Office no 29, Ramanand Sqaure, Jatwada Road, Harsul, Ch. Sambhajinagar 431001</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone size={20} className="text-primary flex-shrink-0" />
              <span className="text-sm font-medium">+91 87669 26571</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail size={20} className="text-primary flex-shrink-0" />
              <span className="text-sm font-medium">contact@goldsmith.org.in</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="pt-12 border-t border-white/5 text-center text-zinc-600 text-xs font-bold uppercase tracking-[0.3em]">
        <p>© {new Date().getFullYear()} Goldsmith EXIM Solutions. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const Blogs = () => {
  const blogImages = [
    "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <section id="blogs" className="py-32 bg-black text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Insights</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase font-corsiva">Latest Blogs</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-video bg-zinc-900 mb-6 overflow-hidden relative rounded-lg border border-white/5">
                <img 
                  src={blogImages[i-1]} 
                  alt="Blog" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-primary font-bold text-[10px] uppercase tracking-widest mb-3 block">Trade Insights</span>
              <h3 className="text-lg font-bold mb-4 group-hover:text-primary transition-colors text-white">The Future of Global EXIM in 2026</h3>
              <p className="text-gray-400 font-light leading-relaxed text-sm">Stay updated with the latest trends and market movements in the international trade industry...</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Marquee = () => {
  const items = [
    "Direct Import & Export",
    "Business Transformation",
    "Training & Development",
    "Supply Chain Management",
    "Strategic Sourcing",
    "Logistics & Transportation",
    "Documentation & Compliance"
  ];

  return (
    <div className="bg-primary py-4 overflow-hidden border-y border-white/10 relative z-20">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ 
          duration: 30, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex whitespace-nowrap"
      >
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex items-center">
            {items.map((item) => (
              <div key={item} className="flex items-center mx-6">
                <span className="text-white font-black uppercase tracking-[0.15em] text-[11px] md:text-xs">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 bg-white rounded-full mx-6"></span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <ScrollToHash />
      <div className="min-h-screen bg-black font-sans selection:bg-primary selection:text-black">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <Marquee />
                <About />
                <Certifications />
                <Training />
                <Blogs />
                <Contact />
              </>
            } />
            <Route path="/service/:slug" element={<ServiceDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
