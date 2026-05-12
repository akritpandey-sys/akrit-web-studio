import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Search, SlidersHorizontal, Layout, Globe, Phone, Laptop } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { MOCK_TEMPLATES, BUSINESS_CATEGORIES } from '../constants/templates';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { OptimizedImage } from '../components/OptimizedImage';

export default function TemplatesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const filteredTemplates = MOCK_TEMPLATES.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         t.businessType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:row items-center justify-between gap-8 mb-20 bg-white/5 p-8 rounded-[2rem] border border-white/10 backdrop-blur-xl">
            <div className="max-w-xl">
               <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter mb-4">ENGINEERING BLUEPRINTS</h1>
               <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">58+ highly advanced multi-theme categories for elite business scaling.</p>
            </div>
            
            <div className="w-full md:w-auto flex flex-col sm:row items-center gap-4">
               <div className="relative w-full sm:w-80 group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-neon-green transition-colors" size={18} />
                  <Input 
                    placeholder="Search niche (e.g. Gym, Dental...)" 
                    className="pl-12 bg-black border-white/10 h-14 rounded-2xl focus:border-neon-green transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
               </div>
               <div className="flex bg-black p-1 rounded-2xl border border-white/10">
                  {['All', 'Basic', 'Normal', 'Advanced', 'Premium'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-6 py-3 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all ${selectedCategory === cat ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
                    >
                      {cat}
                    </button>
                  ))}
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredTemplates.map((template, i) => (
                <motion.div 
                  key={template.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group"
                >
                  <Card className="bg-white/5 border-white/10 rounded-[2.5rem] overflow-hidden group-hover:border-neon-green/30 transition-all shadow-2xl relative">
                    <div className="aspect-[4/3] relative overflow-hidden">
                       <OptimizedImage 
                        src={template.thumbnailUrl} 
                        alt={template.name} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                        width={600}
                        height={450}
                       />
                       
                       {/* Device View Badges */}
                       <div className="absolute top-4 right-4 flex gap-2">
                          <div className="p-2 bg-black/60 backdrop-blur-md rounded-lg text-white/40 hover:text-white transition-colors"><Laptop size={14} /></div>
                          <div className="p-2 bg-black/60 backdrop-blur-md rounded-lg text-white/40 hover:text-white transition-colors"><Phone size={14} /></div>
                       </div>

                        {template.isAiPowered && (
                          <Badge className="absolute top-4 left-4 bg-neon-green text-black uppercase text-[8px] tracking-widest font-black shadow-[0_0_20px_rgba(57,255,20,0.8)] border-none animate-pulse">
                            <Zap size={10} className="mr-1 fill-black" /> AI POWERED
                          </Badge>
                        )}
                       
                       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    </div>
                    
                    <div className="p-8">
                       <div className="flex items-center justify-between mb-4">
                         <span className="text-[10px] uppercase tracking-widest text-white/40 font-black px-3 py-1 bg-white/5 rounded-full border border-white/5">{template.businessType}</span>
                         <span className="text-sm font-mono text-neon-green font-black italic tracking-tighter">₹{template.price.toLocaleString()}</span>
                       </div>
                       
                       <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4 group-hover:text-neon-green transition-colors">{template.name}</h3>
                       
                       <ul className="space-y-2 mb-8">
                          {template.features.slice(0, 3).map((f, idx) => (
                            <li key={idx} className="flex items-center text-[10px] text-white/40 uppercase tracking-widest font-medium">
                               <Zap size={10} className="mr-2 text-neon-green" /> {f}
                            </li>
                          ))}
                       </ul>

                       <div className="flex gap-2">
                          <Button 
                            onClick={() => navigate(template.previewUrl)}
                            className="flex-1 bg-white text-black hover:bg-neon-green font-black uppercase text-[10px] tracking-widest rounded-xl h-12 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                          >
                             Preview
                          </Button>
                          <Button 
                            variant="outline"
                            className="px-6 border-white/10 hover:bg-white/5 hover:border-white/20 rounded-xl font-black uppercase text-[10px] tracking-widest text-white/40 hover:text-white h-12 transition-all flex items-center justify-center"
                            onClick={() => toast.success(`Blueprint ${template.name} Selected`)}
                          >
                             Select
                          </Button>
                       </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {filteredTemplates.length === 0 && (
            <div className="py-40 text-center">
               <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10 text-white/20">
                  <Search size={40} />
               </div>
               <h2 className="text-3xl font-black uppercase italic italic mb-4">No Matches Detected</h2>
               <p className="text-white/40 max-w-md mx-auto">Our neural archive couldn't find a direct match for your query. Try searching for broader business categories.</p>
               <Button onClick={() => setSearchTerm('')} variant="link" className="text-neon-green mt-8 font-black uppercase tracking-widest text-xs underline underline-offset-8">Reset Archive</Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
