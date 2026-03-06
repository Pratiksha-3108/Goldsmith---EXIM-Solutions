import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const SERVICE_DATA: Record<string, any> = {
  'direct-export-import': {
    title: 'Direct Export Import',
    description: 'We are a global direct exporter and importer of commodities and goods, handling international trade transactions with precision and reliability. We also take up project-based shipments based on our clients’ specific requirements, managing the entire journey from sourcing suppliers to final delivery.',
    content: [
      'To make our execution stronger, we have developed data-driven systems that help us understand global supply chain demand, pricing trends, and sourcing opportunities. This allows us to take decisions with more clarity and confidence.',
      'With the support of data and real-time market insights, we plan shipments better, reduce uncertainties, and ensure our clients benefit from well-evaluated and responsibly executed global trade.'
    ],
    exports: [
      { name: 'Agro Products', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&q=80&w=400' },
      { name: 'Indian Spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=400' },
      { name: 'Fresh vegetables', image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&q=80&w=400' },
      { name: 'Food grains and millets', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400' },
      { name: 'Oil extracts', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400' },
      { name: 'Processed food products', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400' },
      { name: 'Dehydrated and frozen vegetables', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400' },
      { name: 'Surgical Items', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400' },
      { name: 'Exotic food products', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400' },
      { name: 'Mouth freshener', image: 'https://images.unsplash.com/photo-1582516753722-b9690129ee80?auto=format&fit=crop&q=80&w=400' }
    ],
    imports: [
      { name: 'Wide range of cosmetics products', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400' },
      { name: 'Electronic items and components', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400' },
      { name: 'Industrial and automotive spares', image: 'https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&q=80&w=400' },
      { name: 'Gym and fitness equipments', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400' },
      { name: 'Toys and lifestyle products', image: 'https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&q=80&w=400' }
    ],
    image: 'https://images.unsplash.com/photo-1494412574743-01948567613d?auto=format&fit=crop&q=80&w=1200'
  },
  'business-transformation': {
    title: 'Business Transformation Partner',
    description: 'We act as a Business Transformation Partner, supporting companies in building and scaling their import–export business with complete operational guidance.',
    content: [
      'In international trade, multiple areas must move together at the same time - sourcing, pricing, compliance, logistics, documentation, and coordination with buyers and suppliers. Managing all these pillars separately can become complex and time-consuming. By partnering with us, businesses get a single, reliable point of contact for their shipments and trade operations.',
      'We assign a dedicated team to closely monitor and track every stage of the process, ensuring clarity, timely communication, and smooth execution. Our end-to-end EXIM solutions cover the entire trade lifecycle, from sourcing and buyer development to negotiations, documentation, compliance, and logistics management.',
      'This allows our clients to stay focused on business growth and strategic decisions while we take responsibility for structured and disciplined execution.'
    ],
    image: 'https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600'
    ]
  },
  'corporate-training': {
    title: 'Corporate Training & Development',
    description: 'We provide specialized training programs for industry professionals, students, and aspiring entrepreneurs who want to start or scale their import–export business. Through our structured learning ecosystem, we have successfully trained 150+ individuals with practical, execution-focused knowledge.',
    content: [
      'Being active industry practitioners, we understand the exact operational requirements companies look for. Our programs are designed to bridge the skills gap and make learners industry-ready with real-world EXIM exposure.',
      'This training is not limited to corporations. Farmers, small business owners, manufacturers, traders, housewives, and students can also take advantage of our programs. We have specially designed modules, created by domain experts, to suit different backgrounds and business goals.',
      'Our focus remains on practical clarity, operational confidence, and real business applicability rather than only theoretical learning.'
    ],
    keyAreas: [
      'Logistics management and shipment planning',
      'Product procurement and global sourcing strategies',
      'Export–import documentation and compliance procedures',
      'Buyer and supplier identification',
      'Trade pricing and negotiation techniques',
      'Incoterms and payment terms understanding',
      'Risk management and shipment execution planning',
      'End-to-end trade lifecycle overview'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600'
    ],
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200'
  }
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = slug ? SERVICE_DATA[slug] : null;

  if (!service) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Service not found</div>;

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors mb-12 font-bold uppercase tracking-widest text-xs">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase font-corsiva">{service.title}</h1>
          <div className="aspect-video rounded-2xl overflow-hidden border border-white/5 mb-12">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          </div>
          <p className="text-xl text-zinc-300 leading-relaxed font-light mb-10">{service.description}</p>
          
          <div className="space-y-8">
            {service.content.map((p: string, i: number) => (
              <p key={i} className="text-zinc-400 leading-relaxed text-lg">{p}</p>
            ))}
          </div>
 
          {service.keyAreas && (
            <div className="mt-16">
              <h3 className="text-2xl md:text-3xl font-black text-white mb-8 tracking-tighter uppercase font-corsiva">Key Areas We Cover</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {service.keyAreas.map((area: string) => (
                  <div key={area} className="flex items-start gap-4 bg-zinc-900/50 p-6 rounded-xl border border-white/5">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                    <span className="text-zinc-300 font-medium">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.exports && (
            <div className="mt-20">
              <h3 className="text-3xl font-black text-white mb-10 tracking-tighter uppercase font-corsiva border-b border-primary/30 pb-4">Product Portfolio - Exports</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {service.exports.map((item: any) => (
                  <div key={item.name} className="group">
                    <div className="aspect-square rounded-xl overflow-hidden mb-3 border border-white/5">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                    </div>
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest text-center group-hover:text-primary transition-colors">{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.imports && (
            <div className="mt-20">
              <h3 className="text-3xl font-black text-white mb-10 tracking-tighter uppercase font-corsiva border-b border-white/30 pb-4">Product Portfolio - Imports</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {service.imports.map((item: any) => (
                  <div key={item.name} className="group">
                    <div className="aspect-square rounded-xl overflow-hidden mb-3 border border-white/5">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                    </div>
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest text-center group-hover:text-white transition-colors">{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.gallery && (
            <div className="mt-20">
              <h3 className="text-3xl font-black text-white mb-10 tracking-tighter uppercase font-corsiva">Session Gallery</h3>
              <div className="grid grid-cols-2 gap-4">
                {service.gallery.map((img: string, i: number) => (
                  <div key={i} className="aspect-video rounded-xl overflow-hidden border border-white/5">
                    <img src={img} alt="Session" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
