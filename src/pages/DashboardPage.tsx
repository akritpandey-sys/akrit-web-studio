import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { collection, query, getDocs, where, limit } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../hooks/useAuth';
import { WebsiteTemplate } from '../types';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Search, SlidersHorizontal, Zap, Layout, Globe, MessageSquare, Bell, Settings, LogOut, LayoutGrid, Send, ShoppingBag } from 'lucide-react';
import { chatWithSupport, generateThemeRecommendations } from '../services/ai';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';
import { ScrollArea } from '../components/ui/scroll-area';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { OptimizedImage } from '../components/OptimizedImage';

import { BUSINESS_CATEGORIES, MOCK_TEMPLATES } from '../constants/templates';

export default function DashboardPage() {
  const { profile, isAdmin } = useAuth();
  const [templates, setTemplates] = useState<WebsiteTemplate[]>(MOCK_TEMPLATES);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: string, content: string }[]>([]);
  const [aiSuggestions, setAiSuggestions] = useState<any[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [currentTab, setCurrentTab] = useState<'templates' | 'orders' | 'support'>('templates');
  const navigate = useNavigate();

  const handleSendMessage = async () => {
    if (!chatMessage.trim()) return;
    const userMsg = { role: 'user', content: chatMessage };
    setChatHistory(prev => [...prev, userMsg]);
    setChatMessage('');
    setAiLoading(true);

    const response = await chatWithSupport(chatMessage, chatHistory);
    setChatHistory(prev => [...prev, { role: 'assistant', content: response || '' }]);
    setAiLoading(false);
  };

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const q = query(collection(db, 'templates'), limit(20));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as WebsiteTemplate[];
        
        if (data.length > 0) {
          setTemplates(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  useEffect(() => {
    const getAiSuggestions = async () => {
      if (searchTerm.length > 3 && templates.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.businessType.toLowerCase().includes(searchTerm.toLowerCase())).length === 0) {
        setAiLoading(true);
        const suggestions = await generateThemeRecommendations(profile?.businessType || 'General', searchTerm);
        setAiSuggestions(Array.isArray(suggestions) ? suggestions : []);
        setAiLoading(false);
      } else {
        setAiSuggestions([]);
      }
    };

    const timeoutId = setTimeout(getAiSuggestions, 1000);
    return () => clearTimeout(timeoutId);
  }, [searchTerm, templates, profile]);

  const handleLogout = () => {
    auth.signOut();
    navigate('/');
  };

  const themeAccent = useMemo(() => {
    const businessType = profile?.businessType || 'General';
    if (businessType.includes('Gym') || businessType.includes('Fitness')) return '#39FF14'; // Neon Green
    if (businessType.includes('Clothing') || businessType.includes('Fashion')) return '#FF69B4'; // Hot Pink / Clean
    if (businessType.includes('Cafe') || businessType.includes('Restaurant')) return '#D2B48C'; // Tan/Cream
    if (businessType.includes('Tech') || businessType.includes('AI')) return '#00FFFF'; // Cyan
    return '#39FF14'; // Default AKRIT Green
  }, [profile?.businessType]);

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-black p-6 flex flex-col hidden lg:flex">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center rotate-12" style={{ backgroundColor: themeAccent }}>
            <Zap size={18} className="text-black" />
          </div>
          <span className="font-bold tracking-tighter text-lg uppercase italic">AKRIT STUDIO</span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem icon={<LayoutGrid size={20} />} label="Templates" active={currentTab === 'templates'} onClick={() => setCurrentTab('templates')} />
          <NavItem icon={<Layout size={20} />} label="My Orders" active={currentTab === 'orders'} onClick={() => setCurrentTab('orders')} />
          <NavItem icon={<MessageSquare size={20} />} label="Support" active={currentTab === 'support'} onClick={() => { setCurrentTab('support'); setChatOpen(true); }} />
          {isAdmin && <NavItem icon={<Settings size={20} />} label="Admin Panel" onClick={() => navigate('/admin')} />}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-3 px-3">
             <div className="w-10 h-10 rounded-full bg-neon-green/20 border border-neon-green/20 flex items-center justify-center text-neon-green font-bold text-sm uppercase">
               {profile?.displayName?.charAt(0) || 'U'}
             </div>
             <div className="overflow-hidden">
                <p className="text-sm font-semibold truncate">{profile?.displayName || 'Pioneer User'}</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">{profile?.role}</p>
             </div>
          </div>
          <Button variant="ghost" className="w-full justify-start text-white/40 border-white/5 hover:bg-white/5" onClick={handleLogout}>
            <LogOut size={18} className="mr-3" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 border-b border-white/5 px-8 flex items-center justify-between bg-black/40 backdrop-blur-md sticky top-0 z-10">
          <div className="flex-1 max-w-xl relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-neon-green transition-colors" size={18} />
            <Input 
              placeholder="Search niche (e.g. Gym, Dental...)" 
              className="pl-12 bg-white/5 border-white/10 h-11 focus:border-neon-green/30 rounded-xl transition-all font-bold text-xs uppercase tracking-widest"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-4">
             <Button variant="outline" className="border-white/10 h-11 rounded-xl px-5">
               <SlidersHorizontal className="mr-2 w-4 h-4" /> Filters
             </Button>
             <div className="relative">
                <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl bg-white/5 border border-white/10">
                   <Bell size={18} className="text-white/40" />
                   <span className="absolute top-2 right-2 w-2 h-2 bg-neon-green rounded-full shadow-[0_0_10px_rgba(57,255,20,0.5)]"></span>
                </Button>
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-6xl mx-auto">
            {currentTab === 'templates' && (
              <>
                <div className="mb-12">
                  <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter mb-4">ENGINEERING BLUEPRINTS</h1>
                  <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">58+ highly advanced multi-theme categories for elite business scaling.</p>
                </div>

                {templates
                  .filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.businessType.toLowerCase().includes(searchTerm.toLowerCase()))
                  .length === 0 && !loading && (
                    <div className="py-20 text-center">
                       <div className="w-20 h-20 bg-neon-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                          <Zap size={32} className="text-neon-green" />
                       </div>
                       <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter italic">No Direct Matches Found</h3>
                       <p className="text-white/40 mb-12">Our neural networks are scanning for possibilities...</p>
                       
                       {aiLoading ? (
                         <div className="flex items-center justify-center gap-2 text-neon-green animate-pulse uppercase tracking-[0.2em] text-[10px]">
                            SCALING AI CORE...
                         </div>
                       ) : aiSuggestions.length > 0 ? (
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                            {aiSuggestions.map((s, i) => (
                              <Card key={i} className="bg-white/5 border border-neon-green/20 p-6 rounded-3xl relative overflow-hidden group">
                                 <div className="absolute top-0 right-0 p-2 bg-neon-green text-black text-[8px] font-bold">AI SUGGESTION</div>
                                 <h4 className="text-lg font-bold mb-2 text-neon-green">{s.theme || s.name}</h4>
                                 <p className="text-sm text-white/60 mb-4">{s.description}</p>
                                 <div className="flex flex-wrap gap-2 mb-4">
                                    {s.features?.map((f: string, j: number) => (
                                      <span key={j} className="text-[9px] uppercase tracking-widest text-white/40">{f}</span>
                                    ))}
                                 </div>
                                 <Button className="w-full bg-white text-black hover:bg-neon-green h-10 rounded-xl text-xs font-bold">Request Blueprint</Button>
                              </Card>
                            ))}
                         </div>
                       ) : (
                         <p className="text-xs text-white/20 uppercase tracking-widest">Type a more specific business niche to trigger AI suggestions.</p>
                       )}
                    </div>
                  )}

                {!loading && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                    {templates
                      .filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.businessType.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map((template) => (
                        <motion.div 
                          key={template.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          whileHover={{ y: -10 }}
                          className="group cursor-pointer"
                        >
                          <Card className="bg-white/5 border-white/10 rounded-3xl overflow-hidden group-hover:border-neon-green/30 transition-all shadow-2xl relative">
                            <div className="aspect-video relative overflow-hidden">
                               <OptimizedImage 
                                src={template.thumbnailUrl} 
                                alt={template.name} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                                width={400}
                                height={225}
                               />
                               {template.isAiPowered && (
                                 <Badge className="absolute top-4 left-4 bg-neon-green text-black uppercase text-[10px] tracking-widest font-black shadow-[0_0_20px_rgba(57,255,20,0.8)] border-none animate-pulse">
                                   <Zap size={10} className="mr-1 fill-black" /> AI POWERED
                                 </Badge>
                               )}
                               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                            </div>
                            <div className="p-6">
                               <div className="flex items-center justify-between mb-2">
                                 <span className="text-[10px] uppercase tracking-widest text-white/40 font-black italic">{template.businessType}</span>
                                 <span className="text-xs font-mono font-bold" style={{ color: `${themeAccent}CC` }}>₹{template.price.toLocaleString()}</span>
                               </div>
                               <h3 className="text-xl font-black italic uppercase tracking-tighter mb-4">{template.name}</h3>
                               <div className="flex flex-wrap gap-2 mb-6">
                                  {template.features.slice(0, 3).map((f, i) => (
                                    <span key={i} className="px-2 py-1 bg-white/5 rounded-md text-[9px] uppercase tracking-wider text-white/60 border border-white/5">{f}</span>
                                  ))}
                               </div>
                               <div className="flex gap-2">
                                  <Button 
                                    onClick={() => navigate(template.previewUrl)}
                                    className="flex-1 bg-white text-black hover:opacity-90 font-black uppercase text-[10px] tracking-widest rounded-xl h-12 transition-all shadow-xl"
                                    style={{ backgroundColor: themeAccent }}
                                  >
                                     Preview
                                  </Button>
                                  <Button 
                                    className="px-6 bg-black text-white border border-white/10 hover:bg-white/5 font-black uppercase text-[10px] tracking-widest rounded-xl h-12 transition-all"
                                    onClick={() => {
                                      toast.success(`Blueprint ${template.name} Selected`);
                                    }}
                                  >
                                     Select
                                  </Button>
                               </div>
                            </div>
                          </Card>
                        </motion.div>
                    ))}
                  </div>
                )}
              </>
            )}

            {currentTab === 'orders' && (
              <div className="py-20 text-center">
                <ShoppingBag size={48} className="mx-auto mb-6 text-white/10" />
                <h2 className="text-3xl font-bold mb-4">NO ACTIVE DEPLOYMENTS</h2>
                <p className="text-white/40 mb-8">Select a blueprint from the grid to initiate your first project.</p>
                <Button onClick={() => setCurrentTab('templates')} className="bg-neon-green text-black font-bold h-12 px-8 rounded-xl underline decoration-2 underline-offset-4">Explore Blueprints</Button>
              </div>
            )}
          </div>
        </div>

        {/* Floating Support Button */}
        <Sheet open={chatOpen} onOpenChange={setChatOpen}>
          <SheetTrigger
            className="fixed bottom-8 right-8 w-14 h-14 text-black rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.4)] hover:scale-110 active:scale-95 transition-all z-20"
            style={{ backgroundColor: themeAccent }}
          >
            <MessageSquare size={24} />
          </SheetTrigger>
          <SheetContent className="bg-black/95 border-white/10 text-white w-full sm:max-w-md p-0 flex flex-col">
            <SheetHeader className="p-6 border-b border-white/5">
              <SheetTitle className="text-white flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: themeAccent }}>
                  <Zap size={18} className="text-black" />
                </div>
                AI SUPPORT CORE
              </SheetTitle>
            </SheetHeader>
            
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4">
                {chatHistory.length === 0 && (
                  <div className="text-center py-10 opacity-40">
                    <Zap size={40} className="mx-auto mb-4" />
                    <p className="text-sm font-mono tracking-widest uppercase italic serif italic">Standby for transmission...</p>
                  </div>
                )}
                {chatHistory.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div 
                      className={`max-w-[80%] p-4 rounded-2xl text-sm ${msg.role === 'user' ? 'text-black font-medium' : 'bg-white/5 border border-white/10'}`}
                      style={msg.role === 'user' ? { backgroundColor: themeAccent } : {}}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {aiLoading && <div className="text-xs animate-pulse font-mono tracking-widest" style={{ color: themeAccent }}>AKRIT AI IS THINKING...</div>}
              </div>
            </ScrollArea>

            <div className="p-6 border-t border-white/5 bg-black">
              <div className="relative">
                <Input 
                  placeholder="Type message..." 
                  className="bg-white/5 border-white/10 h-12 pr-12 rounded-xl"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button 
                  onClick={handleSendMessage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 transition-all hover:scale-110"
                  style={{ color: themeAccent }}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-medium text-sm group ${
        active ? 'bg-neon-green/10 text-neon-green border border-neon-green/10' : 'text-white/40 hover:text-white hover:bg-white/5 border border-transparent'
      }`}
    >
      <div className={`transition-colors ${active ? 'text-neon-green' : 'text-white/20 group-hover:text-white'}`}>
        {icon}
      </div>
      {label}
    </button>
  );
}
