import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Rocket, Shield, Crown, Terminal } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';

export default function PricingPage() {
  const tiers = [
    {
      name: 'Basic',
      price: '5,000',
      desc: 'Essential digital presence for small startups.',
      icon: <Terminal />,
      features: ['5 Visual Components', 'Responsive Design', 'Email Support', 'Basic AI Chat', 'Custom Domain'],
      color: 'white'
    },
    {
      name: 'Normal',
      price: '10,000',
      desc: 'Optimized performance for growing businesses.',
      icon: <Rocket />,
      features: ['15 Advanced Modules', 'High-Speed CDN', 'Priority Support', 'Intermediate AI Agents', 'Analytics Suite'],
      color: 'blue-500'
    },
    {
      name: 'Advanced',
      price: '20,000',
      desc: 'Elite architectural solutions for market leaders.',
      icon: <Shield />,
      features: ['Unlimited Components', 'Auto-Scaling Infrastructure', '24/7 Engineers Access', 'Full AI Automation', 'Multi-Language Support'],
      color: 'purple-500',
      popular: true
    },
    {
      name: 'Premium AI',
      price: '50,000',
      desc: 'Future-proof autonomous systems.',
      icon: <Zap />,
      features: ['Generative Web Interface', 'Self-Healing Code', 'Custom LLM Training', 'Prediction Engines', 'Global Low-Latency'],
      color: 'neon-green'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
             <h1 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter mb-8">ECONOMIC <br /> <span className="text-neon-green">PROTOCOLS</span></h1>
             <p className="text-white/40 max-w-2xl mx-auto text-lg uppercase tracking-widest font-black">Scalable investment tiers for global supremacy.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
             {tiers.map((tier, i) => (
               <motion.div 
                 key={tier.name}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1 }}
                 className={`p-10 rounded-[3rem] border ${tier.popular ? 'border-neon-green/50 bg-neon-green/5' : 'border-white/10 bg-white/5'} relative group hover:border-white/30 transition-all`}
               >
                 {tier.popular && <div className="absolute top-0 right-10 -translate-y-1/2 px-4 py-1 bg-neon-green text-black font-black text-[10px] uppercase tracking-widest rounded-full">POPULAR CHOICE</div>}
                 
                 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-8 bg-black border border-white/10 text-${tier.color} group-hover:scale-110 transition-transform`}>
                    {tier.icon}
                 </div>
                 
                 <h3 className="text-2xl font-black uppercase italic italic mb-2 tracking-tighter">{tier.name}</h3>
                 <p className="text-white/40 text-sm mb-8 font-bold">{tier.desc}</p>
                 
                 <div className="flex items-baseline gap-2 mb-10">
                    <span className="text-white/20 font-mono text-xl">₹</span>
                    <span className="text-5xl font-black tracking-tighter">{tier.price}</span>
                 </div>

                 <ul className="space-y-4 mb-12">
                    {tier.features.map(f => (
                      <li key={f} className="flex items-center text-[11px] font-black uppercase tracking-widest text-white/40">
                         <Check size={14} className="mr-3 text-neon-green" /> {f}
                      </li>
                    ))}
                 </ul>

                 <Button className={`w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest ${tier.popular ? 'bg-neon-green text-black' : 'bg-white text-black hover:bg-neon-green'}`}>
                    Initiate Setup
                 </Button>
               </motion.div>
             ))}
          </div>

          <div className="mt-32 p-16 rounded-[4rem] bg-indigo-600/10 border border-white/10 relative overflow-hidden text-center">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500 blur-[150px] opacity-20 -z-10" />
             <Crown className="w-16 h-16 mx-auto mb-8 text-white/20" />
             <h2 className="text-4xl md:text-6xl font-black uppercase italic italic mb-8">ENTERPRISE CUSTOM</h2>
             <p className="text-white/40 max-w-2xl mx-auto text-lg mb-12 font-bold">For conglomerates requiring full-stack neural sovereignty and dedicated engineering divisions. Custom quotes tailored to your unique global requirements.</p>
             <button className="h-16 px-16 bg-white text-black font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-neon-green transition-all shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                Contact Board of Directors
             </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
