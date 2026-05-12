import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { collection, query, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { WebsiteTemplate } from '../../types';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Plus, Search, Filter, LayoutGrid, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { OptimizedImage } from '../../components/OptimizedImage';
import { BUSINESS_CATEGORIES, MOCK_TEMPLATES } from '../../constants/templates';

export default function BlueprintsPage() {
  const [templates, setTemplates] = useState<WebsiteTemplate[]>(MOCK_TEMPLATES);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTier, setActiveTier] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const snap = await getDocs(collection(db, 'templates'));
        if (snap.docs.length > 0) {
          setTemplates(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as WebsiteTemplate)));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTemplates();
  }, []);

  const filteredTemplates = templates.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         t.businessType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || t.businessType === activeCategory;
    const matchesTier = activeTier === 'All' || t.category === activeTier;
    return matchesSearch && matchesCategory && matchesTier;
  });

  return (
    <AdminLayout>
      <header className="flex flex-col md:row items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter mb-2 italic">Master <span className="text-neon-green">Blueprints</span></h1>
          <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">Management of 58+ neural architecture archetypes.</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
            <Input 
              placeholder="Search blueprints..." 
              className="pl-12 bg-white/5 border-white/10 rounded-xl h-12 text-xs focus:border-neon-green"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button className="h-12 bg-neon-green text-black font-black uppercase text-[10px] tracking-widest rounded-xl px-8 hover:bg-white transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)]">
            <Plus size={18} className="mr-2" /> Sync New
          </Button>
        </div>
      </header>

      <div className="space-y-6 mb-12">
        <div className="flex items-center gap-2 mb-2">
          <Filter size={14} className="text-neon-green" />
          <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Tier Matrix</span>
        </div>
        <div className="flex items-center gap-3 overflow-x-auto pb-2 custom-scrollbar">
          {['All', 'Basic', 'Normal', 'Advanced', 'Premium'].map((tier) => (
            <button
              key={tier}
              onClick={() => setActiveTier(tier)}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                activeTier === tier 
                  ? 'bg-white text-black border-white' 
                  : 'bg-white/5 text-white/40 border-white/10 hover:border-white/20'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 mb-2 pt-4">
          <LayoutGrid size={14} className="text-neon-green" />
          <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Niche Sectors</span>
        </div>
        <div className="flex items-center gap-3 overflow-x-auto pb-4 custom-scrollbar">
          {['All', ...BUSINESS_CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                activeCategory === cat 
                  ? 'bg-neon-green text-black border-neon-green' 
                  : 'bg-white/5 text-white/40 border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="bg-white/5 border-white/10 rounded-[2rem] p-6 group hover:border-neon-green/30 transition-all relative overflow-hidden">
            <div className="aspect-video rounded-3xl overflow-hidden mb-6 relative">
              <OptimizedImage 
                src={template.thumbnailUrl} 
                alt={template.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                width={300}
                height={168}
              />
              {template.isAiPowered && (
                <div className="absolute top-4 left-4 bg-neon-green text-black px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1">
                  <Zap size={10} className="fill-black" /> AI CORE
                </div>
              )}
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/20">{template.businessType}</span>
                <span className="text-xs font-mono font-bold text-neon-green">₹{template.price.toLocaleString()}</span>
              </div>
              <h3 className="text-xl font-black italic uppercase tracking-tighter">{template.name}</h3>
              
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 bg-black border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white/5">Edit</Button>
                <Button className="flex-1 bg-white text-black rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-neon-green transition-colors">Manage</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}
