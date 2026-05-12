import * as React from 'react';
import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { 
  ArrowRight, Zap, Globe, Shield, Layout, MessageSquare, 
  Bot, BarChart3, Star, Layers, Cpu, Code2, Rocket,
  Search, SlidersHorizontal, LayoutGrid, CheckCircle2, Instagram, Github, Mail
} from 'lucide-react';
import { buttonVariants } from '../components/ui/button';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { MOCK_TEMPLATES } from '../constants/templates';
import { Badge } from '../components/ui/badge';
import { cn } from '../lib/utils';
import { OptimizedImage } from '../components/OptimizedImage';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-neon-green selection:text-black overflow-x-hidden uppercase font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl aspect-square bg-gradient-to-b from-neon-green/10 to-transparent blur-3xl rounded-full opacity-30 -z-10" />
        
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] font-black tracking-[0.3em] text-white/80 mb-8 uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
            </span>
            NEXT GENERATION AI WEBSITE ENGINE
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-6xl md:text-9xl font-black tracking-tighter mb-8 leading-[0.8] italic underline transition-all decoration-neon-green/0 hover:decoration-neon-green/100"
          >
            WE BUILD <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neon-green to-white/40 italic">FUTURE-READY</span> <br /> BUSINESS
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-2xl mx-auto text-lg md:text-md mb-12 font-bold tracking-tight lowercase"
          >
            Akrit Studio combines elite craftsmanship with cutting-edge AI to deliver high-performance digital platforms for visionary brands.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <NavLink to="/auth" className={cn(buttonVariants({ size: 'lg' }), "h-16 px-12 bg-white text-black hover:bg-neon-green hover:scale-105 transition-all text-sm font-black uppercase tracking-widest rounded-2xl w-full sm:w-auto shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center")}>
              Initiate Project
            </NavLink>
            <NavLink to="/templates" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), "h-16 px-12 border-white/10 hover:bg-white/5 text-sm rounded-2xl w-full sm:w-auto font-black uppercase tracking-widest flex items-center justify-center")}>
              View Work
            </NavLink>
          </motion.div>
        </div>

        {/* Hero Visual */}
        <div className="mt-32 max-w-6xl mx-auto relative group px-4">
           <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent z-10" />
           <div className="absolute -inset-2 bg-gradient-to-r from-neon-green to-blue-500 rounded-[3rem] blur-2xl opacity-10 group-hover:opacity-30 transition duration-1000" />
           <div className="relative bg-black border border-white/10 rounded-[3rem] overflow-hidden aspect-video shadow-[0_0_80px_rgba(0,0,0,0.5)]">
              <OptimizedImage 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
                alt="Cyber Matrix Preview" 
                className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-1000"
                width={1200}
                height={675}
              />
              <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
                 <div className="text-center p-12 bg-black/80 rounded-[2.5rem] border border-white/10 backdrop-blur-2xl max-w-md">
                    <Zap className="w-16 h-16 text-neon-green mx-auto mb-6 drop-shadow-[0_0_15px_rgba(57,255,20,0.8)]" />
                    <p className="text-3xl font-black uppercase italic tracking-tighter mb-4">Billion-Dollar Design</p>
                    <p className="text-white/40 text-xs font-bold tracking-[0.2em]">High-Velocity Conversion Systems</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Trust Loop */}
      <section className="py-20 border-y border-white/5 overflow-hidden">
        <div className="flex gap-20 whitespace-nowrap animate-marquee">
           {Array.from({ length: 10 }).map((_, i) => (
             <div key={i} className="flex items-center gap-4 text-white/20 font-black text-2xl uppercase tracking-widest italic">
                <span>Akrit Advanced Systems</span>
                <Zap className="text-neon-green" />
                <span>Next-Gen Architecture</span>
                <Globe />
                <span>Global Deployment</span>
             </div>
           ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24 flex flex-col md:flex-row items-center justify-between gap-8 border-b border-white/5 pb-10">
             <div>
                <h2 className="text-base text-neon-green font-black tracking-[0.3em] uppercase mb-4">Expertise Modules</h2>
                <h3 className="text-4xl md:text-6xl font-black tracking-tighter italic uppercase">ENGINEERED FOR SUPREMACY</h3>
             </div>
             <div className="max-w-sm text-right hidden md:block">
                <p className="text-white/40 font-bold uppercase text-xs tracking-widest leading-relaxed">
                   We deploy industrial-grade digital weaponry to capture and dominate your market niche.
                </p>
             </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'AI Automation', icon: <Cpu />, desc: 'Neural-powered agents that scale your business autonomously.' },
              { title: 'High-End Design', icon: <Layout />, desc: 'Pixel-perfect interfaces inspired by Apple & Stripe standards.' },
              { title: 'Cloud Infrastructure', icon: <Shield />, desc: 'Bank-grade security protocols for global data integrity.' },
              { title: 'Mobile Supremacy', icon: <Globe />, desc: 'Ultra-fast experiences for the modern nomadic user.' },
              { title: 'Growth Engines', icon: <BarChart3 />, desc: 'Advanced analytics that predict future market shifts.' },
              { title: 'Modern Code', icon: <Code2 />, desc: 'Optimized TypeScript matrices for zero-latency execution.' }
            ].map((s, i) => (
              <div key={i} className="group p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-neon-green/30 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center mb-8 group-hover:bg-neon-green group-hover:text-black transition-all border border-white/5 group-hover:rotate-6">
                  {s.icon}
                </div>
                <h4 className="text-2xl font-black italic uppercase tracking-tighter mb-4">{s.title}</h4>
                <p className="text-white/40 font-bold uppercase text-[10px] tracking-widest leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Preview Section */}
      <section id="portfolio" className="py-40 bg-zinc-950/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-col md:flex-row items-end justify-between gap-12 mb-24">
              <div>
                 <h2 className="text-neon-green font-black tracking-[0.3em] mb-4 uppercase">Latest Deployments</h2>
                 <h3 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.8]">Master Archives</h3>
              </div>
              <NavLink to="/templates">
                 <Button variant="outline" className="rounded-full h-16 px-10 border-white/10 font-bold hover:bg-white hover:text-black uppercase text-xs">Explore All Blueprints →</Button>
              </NavLink>
           </div>

           <div className="grid md:grid-cols-2 gap-8">
              {MOCK_TEMPLATES.slice(0, 4).map((template, i) => (
                <motion.div 
                  key={template.id}
                  whileHover={{ y: -20 }}
                  className="group relative h-[600px] rounded-[3.5rem] overflow-hidden border border-white/10"
                >
                   <OptimizedImage 
                    src={template.thumbnailUrl} 
                    alt={template.name} 
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-110 group-hover:scale-100"
                    width={800}
                    height={600}
                   />
                   <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-black via-black/80 to-transparent">
                      <div className="flex items-center gap-4 mb-4">
                         <Badge className="bg-neon-green text-black font-black uppercase text-[8px]">{template.category}</Badge>
                         <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">{template.businessType}</span>
                      </div>
                      <h4 className="text-4xl font-black uppercase italic mb-6">{template.name}</h4>
                      <NavLink to={template.previewUrl} className={cn(buttonVariants(), "rounded-full bg-white text-black h-12 px-8 font-black uppercase text-[10px] tracking-widest hover:bg-neon-green flex items-center justify-center")}>
                        Live Preview
                      </NavLink>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* AI Solutions Showcase */}
      <section id="ai" className="py-40 px-6">
         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
            <div>
               <div className="w-16 h-16 bg-neon-green/10 rounded-2xl flex items-center justify-center text-neon-green mb-8 border border-neon-green/30">
                  <Bot size={32} />
               </div>
               <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.9] mb-8">AI CORE <br /> INTEGRATION</h2>
               <p className="text-white/40 text-lg font-bold leading-relaxed mb-12 uppercase tracking-tight">
                  Our systems don't just display data. They analyze, interact, and evolve based on real-time neural inputs from your users.
               </p>
               <ul className="space-y-6">
                  {[
                    'Autonomous Customer Support Delta-9',
                    'Strategic Market Automation Matrices',
                    'Generative Brand Identity Protocols',
                    'Predictive Traffic Routing Systems'
                  ].map(f => (
                    <li key={f} className="flex items-center text-xs font-black uppercase tracking-widest text-white/80">
                       <Zap size={14} className="mr-4 text-neon-green" /> {f}
                    </li>
                  ))}
               </ul>
               <NavLink to="/ai-solutions" className="block mt-16 text-black">
                  <span className={cn(buttonVariants(), "h-16 px-10 bg-white text-black rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-neon-green flex items-center justify-center w-fit")}>Explore AI Solutions</span>
               </NavLink>
            </div>
            <div className="relative">
               <div className="absolute inset-0 bg-neon-green/5 blur-[100px] -z-10" />
               <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`p-8 bg-white/5 border border-white/10 rounded-[2.5rem] aspect-square flex flex-col justify-between ${i % 2 === 0 ? 'translate-y-12' : ''}`}>
                       <Cpu className="text-neon-green w-10 h-10" />
                       <div className="h-px bg-white/10 w-full" />
                       <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Neural Link {i}</p>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-40 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
           <h2 className="text-neon-green font-black tracking-[0.4em] mb-4 uppercase text-center italic">Economic Protocols</h2>
           <h3 className="text-4xl md:text-6xl font-black uppercase italic mb-20 tracking-tighter text-center">Choose Your Velocity</h3>
           
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: 'Basic', price: '₹5K', color: 'white' },
                { name: 'Normal', price: '₹10K', color: 'cyan-400' },
                { name: 'Advanced', price: '₹20K', color: 'purple-500' },
                { name: 'Premium AI', price: '₹50K', color: 'neon-green' }
              ].map((tier, i) => (
                <div key={i} className="p-10 rounded-[3rem] bg-black border border-white/10 hover:border-white/30 transition-all text-left group">
                   <h4 className="text-lg font-black uppercase italic mb-6">{tier.name}</h4>
                   <p className="text-4xl font-black mb-8 italic tracking-tighter transition-colors group-hover:text-neon-green">{tier.price}</p>
                   <NavLink to="/auth" className="block text-black">
                    <span className={cn(buttonVariants(), "w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest mb-8 bg-white text-black flex items-center justify-center")}>Initiate Protocol</span>
                   </NavLink>
                   <ul className="space-y-4">
                      {[1, 2, 3, 4].map(f => (
                        <li key={f} className="flex items-center text-[9px] font-black uppercase tracking-widest text-white/20">
                           <Zap size={10} className="mr-2 text-neon-green" /> Feature Sync {f}
                        </li>
                      ))}
                   </ul>
                </div>
              ))}
           </div>
           
           <NavLink to="/pricing" className="block mt-16 text-neon-green font-black uppercase tracking-widest text-xs underline underline-offset-8 text-center">Compare All Economics →</NavLink>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
           <h2 className="text-neon-green font-black tracking-[0.4em] mb-4 uppercase text-center italic">Neural Feedback</h2>
           <h3 className="text-4xl md:text-6xl font-black uppercase italic mb-20 tracking-tighter text-center">Protocol Success Stories</h3>
           
           <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'Marcus Chen', company: 'Nexus Core', text: 'Akrit Studio didn\'t just build a site, they built a growth engine. Our conversion rates spiked 400% after deployment.' },
                { name: 'Sarah Jenkins', company: 'Aura Fitness', text: 'The AI automation features are a game-changer. My gym operates 24/7 now without manual oversight.' },
                { name: 'Victor Vance', company: 'Vance Real Estate', text: 'The futuristic UI alone positions us as the market leader. Incredible craftsmanship and technical prowess.' }
              ].map((t, i) => (
                <div key={i} className="p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-default">
                   <div className="flex gap-1 mb-6">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 text-neon-green fill-neon-green" />
                      ))}
                   </div>
                   <p className="text-lg font-bold mb-8 italic tracking-tight text-white/80 line-relaxed leading-[1.6]">"{t.text}"</p>
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 border border-white/10" />
                      <div>
                         <p className="text-xs font-black uppercase tracking-widest">{t.name}</p>
                         <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">{t.company}</p>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
