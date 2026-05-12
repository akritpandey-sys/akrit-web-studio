import React from 'react';
import { motion } from 'motion/react';
import { Zap, MessageSquare, LayoutGrid, Shield, Globe, Cpu, BarChart3, Bot } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export default function AISolutionsPage() {
  const solutions = [
    {
      title: 'AI Chatbots',
      desc: 'Neural-powered language models that handle customer queries with 99% accuracy and human-like empathy.',
      icon: <MessageSquare size={32} />,
      gradient: 'from-blue-500 to-cyan-400'
    },
    {
      title: 'Business Automation',
      desc: 'Eliminate repetitive tasks with intelligent workflows that connect your entire business ecosystem.',
      icon: <Cpu size={32} />,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'AI Website Builder',
      desc: 'Generate entire digital experiences matching your brand DNA in seconds using vision-language models.',
      icon: <Bot size={32} />,
      gradient: 'from-orange-500 to-yellow-500'
    },
    {
      title: 'Customer Support AI',
      desc: '24/7 automated support systems that resolve tickets and escalate complex issues to humans seamlessly.',
      icon: <Zap size={32} />,
      gradient: 'from-green-500 to-emerald-400'
    },
    {
      title: 'AI Branding Tools',
      desc: 'Create consistent, high-impact visual identities, logos, and style guides powered by generative AI.',
      icon: <LayoutGrid size={32} />,
      gradient: 'from-red-500 to-rose-400'
    },
    {
      title: 'Marketing Intelligence',
      desc: 'Predictive analytics that identify emerging trends before they happen, giving you a massive edge.',
      icon: <BarChart3 size={32} />,
      gradient: 'from-indigo-500 to-blue-600'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="inline-block p-3 rounded-2xl bg-white/5 border border-white/10 mb-6 text-neon-green"
             >
                <Zap size={24} />
             </motion.div>
             <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 italic italic uppercase">AI SOLUTIONS</h1>
             <p className="text-white/40 max-w-2xl mx-auto text-lg">
               We don't just build websites. We build autonomous digital employees that scale your business with zero friction.
             </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-default overflow-hidden relative"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${s.gradient} blur-[80px] opacity-10 group-hover:opacity-30 transition-opacity`} />
                
                <div className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center mb-8 text-white group-hover:bg-white group-hover:text-black transition-colors relative z-10">
                  {s.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 relative z-10">{s.title}</h3>
                <p className="text-white/40 leading-relaxed relative z-10">{s.desc}</p>
                
                <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between relative z-10">
                   <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold">Category: AI Agent</span>
                   <button className="text-xs text-neon-green hover:underline">Learn More →</button>
                </div>
              </motion.div>
            ))}
          </div>

          <section className="mt-32 p-12 rounded-[3rem] bg-gradient-to-r from-neon-green/20 to-blue-500/20 border border-white/10 relative overflow-hidden">
             <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:40px_40px]" />
             <div className="relative z-10 flex flex-col md:row items-center justify-between gap-12">
                <div className="max-w-xl">
                   <h2 className="text-4xl font-bold mb-6 italic italic">READY FOR THE UPGRADE?</h2>
                   <p className="text-white/60 text-lg">
                      Our custom AI solutions are tailored to your specific business niche. Connect with our engineers to begin your automation journey.
                   </p>
                </div>
                <button className="h-16 px-12 bg-white text-black font-black uppercase tracking-tighter text-xl rounded-2xl hover:bg-neon-green transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                   Connect Now
                </button>
             </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
