import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, ArrowLeft, Layout, Smartphone, Monitor, Shield, 
  MapPin, Phone, Mail, Instagram, Twitter, Facebook,
  Star, ChevronRight, Play, CheckCircle2, User, 
  Calendar, Layers, Rocket, Heart, Globe
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ScrollArea } from '../components/ui/scroll-area';
import { Badge } from '../components/ui/badge';
import { OptimizedImage } from '../components/OptimizedImage';
import { BUSINESS_CATEGORIES, MOCK_TEMPLATES } from '../constants/templates';

type PreviewTab = 'Home' | 'About' | 'Services' | 'Pricing' | 'Gallery' | 'Contact' | 'FAQ' | 'Booking' | 'Dashboard';

export default function PreviewPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<PreviewTab>('Home');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  
  const template = MOCK_TEMPLATES.find(t => t.id === `temp-${slug}` || t.previewUrl === `/preview/${slug}`);
  const categoryName = template?.businessType || slug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'Business';
  
  // Theme color based on category (deterministic)
  const getThemeColor = () => {
    const sum = categoryName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const colors = ['#39FF14', '#00FFFF', '#FF00FF', '#FFD700', '#FF4500', '#ADFF2F', '#00BFFF'];
    return colors[sum % colors.length];
  };

  const themeColor = getThemeColor();

  if (!template && slug) {
    // Fallback if template not found but slug exists
  }

  const InternalNavbar = () => (
    <nav className="flex items-center justify-between px-8 py-6 sticky top-0 bg-white/5 backdrop-blur-3xl border-b border-white/5 z-50">
       <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: themeColor }}>
             <Rocket size={24} className="fill-black/20" />
          </div>
          <span className="text-xl font-black italic uppercase tracking-tighter">{categoryName} <span style={{ color: themeColor }}>Pro</span></span>
       </div>
       <div className="hidden md:flex items-center gap-8 text-[10px] uppercase font-black tracking-[0.2em] text-white/40">
          {(['Home', 'About', 'Services', 'Pricing', 'Gallery', 'Contact'] as PreviewTab[]).map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`hover:text-white transition-colors ${activeTab === tab ? 'text-white' : ''}`}
              style={activeTab === tab ? { color: themeColor } : {}}
            >
              {tab}
            </button>
          ))}
       </div>
       <Button onClick={() => setActiveTab('Booking')} className="rounded-full px-8 h-12 font-black uppercase text-[10px] tracking-widest shadow-xl" style={{ backgroundColor: themeColor, color: '#000' }}>
          Book Now
       </Button>
    </nav>
  );

  const InternalFooter = () => (
    <footer className="px-8 py-20 bg-white/5 border-t border-white/5 mt-20">
       <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
               <Rocket className="w-8 h-8" style={{ color: themeColor }} />
               <span className="text-xl font-bold uppercase italic">{categoryName}</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">Redefining the digital boundary for modern {categoryName.toLowerCase()} industries through technology and design.</p>
            <div className="flex gap-4">
               {[Instagram, Twitter, Facebook].map((Icon, i) => (
                 <a key={i} href="#" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"><Icon size={18} /></a>
               ))}
            </div>
          </div>
          <div>
            <h4 className="font-black text-[10px] uppercase tracking-widest mb-6 opacity-30">Quick Access</h4>
            <ul className="space-y-4 text-sm text-white/40 font-bold">
               {['History', 'Our Team', 'Case Studies', 'Insights'].map(i => (
                 <li key={i}><a href="#" className="hover:text-white transition-colors">{i}</a></li>
               ))}
            </ul>
          </div>
          <div>
            <h4 className="font-black text-[10px] uppercase tracking-widest mb-6 opacity-30">Legal Protocol</h4>
            <ul className="space-y-4 text-sm text-white/40 font-bold">
               {['Privacy Policy', 'Service Terms', 'Support', 'F.A.Q'].map(i => (
                 <li key={i}><a href="#" className="hover:text-white transition-colors">{i}</a></li>
               ))}
            </ul>
          </div>
          <div>
             <div className="p-6 bg-black/60 rounded-3xl border border-white/10">
                <h4 className="font-bold mb-2">Weekly Intelligence</h4>
                <p className="text-xs text-white/40 mb-4">Stay ahead of the competition with our curated updates.</p>
                <div className="relative">
                   <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-white/20 outline-none" placeholder="neural@mail.co" />
                   <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: themeColor }} size={16} />
                </div>
             </div>
          </div>
       </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Simulation Header */}
      <div className="fixed top-0 left-0 w-full h-16 bg-black/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-6 z-[100]">
         <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/templates')}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl text-white/40 hover:text-white transition-colors text-xs font-black uppercase tracking-widest"
            >
              <ArrowLeft size={14} /> Exit Simulation
            </button>
            <div className="h-4 w-[1px] bg-white/10 mx-2" />
            <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/20">PREVIEW MODE: {categoryName} ELITE</span>
         </div>

         <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            <button 
              onClick={() => setDevice('desktop')}
              className={`p-2 rounded-lg transition-all ${device === 'desktop' ? 'bg-white text-black' : 'text-white/40'}`}
            >
              <Monitor size={16} />
            </button>
            <button 
              onClick={() => setDevice('mobile')}
              className={`p-2 rounded-lg transition-all ${device === 'mobile' ? 'bg-white text-black' : 'text-white/40'}`}
            >
              <Smartphone size={16} />
            </button>
         </div>

         <div className="flex items-center gap-4">
            <Badge className="bg-neon-green text-black font-black uppercase text-[8px] tracking-[0.2em] rounded-md px-2 py-1">AI SYNCED</Badge>
            <button className="h-10 px-6 bg-white text-black font-black uppercase text-[10px] tracking-[0.2em] rounded-xl hover:bg-neon-green transition-all">
               Deploy This
            </button>
         </div>
      </div>

      <div className={`pt-16 flex justify-center p-8 transition-all duration-700 ${device === 'mobile' ? 'px-4' : 'px-8'}`}>
         <div className={`bg-black border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-700 relative ${device === 'mobile' ? 'w-[375px] h-[812px] rounded-[3rem] border-[12px] border-black ring-4 ring-white/5' : 'w-full max-w-7xl rounded-3xl min-h-[90vh]'}`}>
            <ScrollArea className="h-full w-full custom-scrollbar">
               <div className="relative">
                  <InternalNavbar />
                  
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={activeTab}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="px-8"
                    >
                      {activeTab === 'Home' && (
                        <div className="py-20">
                           <div className="max-w-3xl">
                              <Badge className="mb-6 uppercase tracking-[0.3em] font-black text-[9px] py-1 border border-white/10 bg-white/5 text-white/60">Elite ${categoryName} Performance</Badge>
                              <h1 className="text-6xl md:text-8xl font-black italic uppercase leading-[0.85] tracking-tight mb-8">
                                 UNLEASH <br /> 
                                 <span style={{ color: themeColor }}>SUPREMACY</span> <br /> 
                                 IN {categoryName}
                              </h1>
                              <p className="text-white/40 text-lg md:text-xl max-w-xl leading-relaxed mb-12">
                                 Everything you need to dominate the modern marketplace and establish industry-wide authority.
                              </p>
                              <div className="flex gap-4">
                                 <Button size="lg" className="rounded-full px-10 h-14 font-black uppercase text-xs tracking-widest shadow-2xl" style={{ backgroundColor: themeColor, color: '#000' }}>
                                    Launch Project
                                 </Button>
                                 <Button size="lg" variant="outline" className="rounded-full px-10 h-14 font-black uppercase text-xs tracking-widest border-white/10 hover:bg-white/5">
                                    Our Systems
                                 </Button>
                              </div>
                           </div>
                           
                           <div className="mt-32 grid md:grid-cols-3 gap-8">
                              {[
                                { title: 'Dynamic Speed', icon: <Zap /> },
                                { title: 'Bank Security', icon: <Shield /> },
                                { title: 'Global Scale', icon: <Globe /> }
                              ].map((f, i) => (
                                <div key={i} className="p-10 rounded-[2rem] bg-white/5 border border-white/10 hover:border-white/20 transition-all group">
                                   <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:scale-110" style={{ backgroundColor: `${themeColor}20`, color: themeColor }}>
                                      {f.icon}
                                   </div>
                                   <h4 className="text-2xl font-bold mb-4">{f.title}</h4>
                                   <p className="text-white/40 text-sm">Industrial-grade performance engineering for high-velocity scalability.</p>
                                </div>
                              ))}
                           </div>
                        </div>
                      )}

                      {activeTab === 'Services' && (
                        <div className="py-20">
                           <h2 className="text-5xl font-black italic uppercase italic mb-16 tracking-tighter">OUR <span style={{ color: themeColor }}>CORE</span> CAPABILITIES</h2>
                           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                              {Array.from({ length: 8 }).map((_, i) => (
                                <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all cursor-pointer">
                                   <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${themeColor}20`, color: themeColor }}>
                                      <Layers size={20} />
                                   </div>
                                   <h4 className="font-bold mb-2">Protocol 0{i + 1}</h4>
                                   <p className="text-xs text-white/40 leading-relaxed">Integrated automation for high-impact {categoryName.toLowerCase()} workflows.</p>
                                </div>
                              ))}
                           </div>
                        </div>
                      )}

                      {activeTab === 'Gallery' && (
                        <div className="py-20">
                           <h2 className="text-5xl font-black italic uppercase italic mb-16 tracking-tighter">VISIBLE <span style={{ color: themeColor }}>IMPACT</span></h2>
                           <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                              {[
                                'photo-1', 'photo-2', 'photo-3', 'photo-4', 'photo-5', 'photo-6'
                              ].map((id, i) => (
                                <div key={i} className="aspect-square rounded-3xl overflow-hidden border border-white/5 relative group">
                                   <OptimizedImage 
                                    src={`https://source.unsplash.com/featured/800x800?${encodeURIComponent(categoryName)},${i}`} 
                                    alt={`${categoryName} gallery ${i}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    width={400}
                                    height={400}
                                   />
                                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                      <Button variant="outline" size="sm" className="rounded-full border-white/20 text-white font-bold uppercase text-[10px] tracking-widest px-6 h-10">Expand</Button>
                                   </div>
                                </div>
                              ))}
                           </div>
                        </div>
                      )}

                      {activeTab === 'Pricing' && (
                        <div className="py-20">
                           <div className="grid md:grid-cols-3 gap-8">
                              {[
                                { pkg: 'Standard', price: '4,999', color: 'text-white/60' },
                                { pkg: 'Enterprise', price: '12,499', color: 'text-white', primary: true },
                                { pkg: 'Quantum', price: '29,999', color: themeColor }
                              ].map((p, i) => (
                                <div key={i} className={`p-10 rounded-[2.5rem] border ${p.primary ? 'border-white/20 bg-white/5' : 'border-white/5 bg-black'} relative overflow-hidden group`}>
                                   {p.primary && <div className="absolute top-0 right-0 p-3 px-6 bg-white text-black font-black text-[8px] uppercase tracking-widest rounded-bl-2xl">Elite Choice</div>}
                                   <h4 className="text-xl font-black uppercase italic italic mb-8">{p.pkg}</h4>
                                   <div className="flex items-baseline gap-2 mb-8">
                                      <span className="text-white/40 font-mono">₹</span>
                                      <span className="text-5xl font-black tracking-tighter" style={{ color: p.primary ? '#fff' : (p.color.startsWith('#') ? p.color : 'inherit') }}>{p.price}</span>
                                      <span className="text-white/20 text-xs font-mono">/mo</span>
                                   </div>
                                   <ul className="space-y-4 mb-10">
                                      {['Neural Analytics', 'Unlimited Deployments', '24/7 Priority Support', 'Custom Domain Sync'].map(feat => (
                                        <li key={feat} className="flex items-center text-xs text-white/40 font-bold uppercase tracking-widest">
                                           <CheckCircle2 size={12} className="mr-3" style={{ color: themeColor }} /> {feat}
                                        </li>
                                      ))}
                                   </ul>
                                   <Button className="w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest" style={{ backgroundColor: p.primary ? themeColor : 'white', color: 'black' }}>
                                      Deploy System
                                   </Button>
                                </div>
                              ))}
                           </div>
                        </div>
                      )}

                      {activeTab === 'Booking' && (
                        <div className="py-20 max-w-4xl mx-auto">
                            <div className="grid md:grid-cols-2 gap-12">
                               <div>
                                  <h2 className="text-4xl font-black italic italic uppercase tracking-tighter mb-6">SECURE A <span style={{ color: themeColor }}>TIMESLOT</span></h2>
                                  <p className="text-white/40 mb-12">Select your objective and our systems will prioritize your request within the neural queue.</p>
                                  <div className="space-y-6">
                                     <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                        <h4 className="font-bold mb-2">Cyber Core Support</h4>
                                        <p className="text-xs text-white/40">Immediate assistance for critical deployments.</p>
                                     </div>
                                     <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                        <h4 className="font-bold mb-2">Neural Strategy</h4>
                                        <p className="text-xs text-white/40">long-term roadmap planning for global scaling.</p>
                                     </div>
                                  </div>
                               </div>
                               <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10">
                                  <div className="space-y-4">
                                     {['Project Objective', 'Preferred Intel Channel', 'Budget Authority'].map(f => (
                                       <div key={f}>
                                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 mb-2 block">{f}</label>
                                          <input className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 focus:ring-1 focus:ring-neon-green outline-none text-sm" placeholder="..." />
                                       </div>
                                     ))}
                                     <Button className="w-full h-16 rounded-xl font-black uppercase text-xs tracking-widest mt-4" style={{ backgroundColor: themeColor, color: '#000' }}>Confirm Reservation</Button>
                                  </div>
                               </div>
                            </div>
                        </div>
                      )}

                      {activeTab === 'Dashboard' && (
                        <div className="py-20">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                               {[
                                 { label: 'Neural Traffic', val: '1.2M', growth: '+12%' },
                                 { label: 'Active Signals', val: '450', growth: '+5%' },
                                 { label: 'System Load', val: '14%', growth: 'Optimized' },
                                 { label: 'Econ Flow', val: '₹4.5L', growth: '+22%' }
                               ].map((s, i) => (
                                 <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                    <p className="text-[10px] font-black tracking-widest text-white/20 uppercase mb-2">{s.label}</p>
                                    <p className="text-2xl font-black mb-1">{s.val}</p>
                                    <p className="text-[9px] text-neon-green font-mono uppercase tracking-widest">{s.growth}</p>
                                 </div>
                               ))}
                            </div>
                            <div className="grid md:grid-cols-2 gap-8">
                               <div className="aspect-video bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center relative overflow-hidden">
                                  <BarChart3 className="w-20 h-20 text-white/10" />
                                  <div className="absolute inset-x-8 bottom-8 h-40 flex items-end gap-2">
                                     {Array.from({ length: 20 }).map((_, i) => (
                                       <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${Math.random() * 80 + 20}%`, backgroundColor: themeColor, opacity: 0.2 + (Math.random() * 0.4) }} />
                                     ))}
                                  </div>
                               </div>
                               <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                                  <h4 className="font-black text-xs uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Recent Activity Logs</h4>
                                  <div className="space-y-4">
                                     {Array.from({ length: 5 }).map((_, i) => (
                                       <div key={i} className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest">
                                          <div className="flex items-center gap-3">
                                             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
                                             <span className="text-white/60">Signal Received from Zone 0{i + 1}</span>
                                          </div>
                                          <span className="text-white/20">2m ago</span>
                                       </div>
                                     ))}
                                  </div>
                               </div>
                            </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <InternalFooter />
               </div>
            </ScrollArea>
         </div>
      </div>
    </div>
  );
}

function BarChart3(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>
    </svg>
  );
}
