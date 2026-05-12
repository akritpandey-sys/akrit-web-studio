import * as React from "react";
import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, query, getDocs, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../hooks/useAuth';
import { WebsiteTemplate, Order, UserProfile } from '../types';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { toast } from 'sonner';
import { 
  Plus, Trash2, Edit3, Users, LayoutGrid, ShoppingBag, 
  BarChart3, ChevronRight, ArrowLeft, TrendingUp, 
  DollarSign, Activity, MessageSquare, Bell, Settings,
  Globe, Shield, Zap, Search, Filter, Download, MoreVertical
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { OptimizedImage } from '../components/OptimizedImage';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar, Cell,
  PieChart, Pie
} from 'recharts';
import { MOCK_ORDERS } from '../constants/orders';
import { MOCK_TEMPLATES } from '../constants/templates';

export default function AdminDashboard() {
  const { profile, isAdmin } = useAuth();
  const [templates, setTemplates] = useState<WebsiteTemplate[]>(MOCK_TEMPLATES);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [newBlueprint, setNewBlueprint] = useState({
    name: '',
    businessType: '',
    price: '',
    description: '',
    thumbnailUrl: ''
  });
  const navigate = useNavigate();

  const handleSyncBlueprint = async () => {
    if (!newBlueprint.name || !newBlueprint.businessType) {
      toast.error("Critical missing data in neural matrix.");
      return;
    }
    
    try {
      const blueprint = {
        name: newBlueprint.name,
        businessType: newBlueprint.businessType,
        price: Number(newBlueprint.price) || 0,
        description: newBlueprint.description,
        thumbnailUrl: newBlueprint.thumbnailUrl || `https://source.unsplash.com/featured/1600x900?${newBlueprint.businessType.toLowerCase()}`,
        features: ['AI Ready', 'Custom UI'],
        category: 'Premium',
        tags: [newBlueprint.businessType, 'Modern'],
        previewUrl: `/preview/${newBlueprint.name.toLowerCase().replace(/\s+/g, '-')}`,
        isAiPowered: true,
        stats: { views: 0, saves: 0 }
      };

      await addDoc(collection(db, 'templates'), blueprint);
      setTemplates(prev => [...prev, { ...blueprint, id: Date.now().toString() } as any]);
      toast.success("Blueprint successfully injected into archive.");
      setNewBlueprint({ name: '', businessType: '', price: '', description: '', thumbnailUrl: '' });
    } catch (err) {
      console.error(err);
      toast.error("Sync Protocol Failure.");
    }
  };

  useEffect(() => {
    if (!isAdmin) {
       navigate('/dashboard');
       return;
    }

    const fetchData = async () => {
      try {
        const usersSnap = await getDocs(collection(db, 'users'));
        setUsers(usersSnap.docs.map(d => ({ uid: d.id, ...d.data() })) as unknown as UserProfile[]);
        // In real app we fetch templates/orders from firestore, but for "Advanced Frontend" we use our 50-60 mock templates if empty
        const [templatesSnap, ordersSnap] = await Promise.all([
          getDocs(collection(db, 'templates')),
          getDocs(collection(db, 'orders')),
        ]);

        if (templatesSnap.docs.length > 0) setTemplates(templatesSnap.docs.map(d => ({ id: d.id, ...d.data() })) as WebsiteTemplate[]);
        if (ordersSnap.docs.length > 0) setOrders(ordersSnap.docs.map(d => ({ id: d.id, ...d.data() })) as Order[]);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load real-time sync. Using local neural cache.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAdmin]);

  // Analytics Data
  const revenueData = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => ({
      day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      revenue: Math.floor(Math.random() * 50000) + 20000,
      orders: Math.floor(Math.random() * 20) + 5
    }));
  }, []);

  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    orders.forEach(o => {
      // Find template category
      const temp = templates.find(t => t.id === o.templateId);
      const cat = temp?.businessType || 'Other';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value })).slice(0, 5);
  }, [orders, templates]);

  const COLORS = ['#39FF14', '#00FFFF', '#FF00FF', '#FFD700', '#FF4500'];

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      {/* Sidebar Navigation */}
      <aside className="w-20 lg:w-64 border-r border-white/5 flex flex-col bg-black/50 backdrop-blur-3xl sticky top-0 h-screen overflow-y-auto">
         <div className="p-8 pb-12 flex items-center justify-center lg:justify-start gap-3">
            <div className="w-10 h-10 bg-neon-green rounded-xl flex items-center justify-center rotate-12">
               <Zap className="text-black" size={24} />
            </div>
            <span className="text-xl font-black italic uppercase italic hidden lg:block tracking-tighter">Control <span className="text-neon-green">Panel</span></span>
         </div>

         <div className="flex-1 flex flex-col px-4 gap-4">
            {[
              { icon: <Activity />, label: 'Analytics' },
              { icon: <ShoppingBag />, label: 'Deployments' },
              { icon: <LayoutGrid />, label: 'Blueprints' },
              { icon: <Users />, label: 'Users' },
              { icon: <MessageSquare />, label: 'Chat Support' },
              { icon: <Bell />, label: 'Alerts' },
              { icon: <Settings />, label: 'System Settings' }
            ].map((item, i) => (
              <button 
                key={i} 
                className={`flex items-center justify-center lg:justify-start gap-4 p-4 rounded-2xl transition-all ${i === 0 ? 'bg-neon-green/10 text-neon-green' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
              >
                 {item.icon}
                 <span className="text-xs font-black uppercase tracking-widest hidden lg:block">{item.label}</span>
              </button>
            ))}
         </div>

         <div className="p-6 border-t border-white/5">
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
               <div className="w-10 h-10 rounded-xl bg-neon-green/20 flex items-center justify-center text-neon-green flex-shrink-0">
                  <UserIcon size={20} />
               </div>
               <div className="hidden lg:block truncate">
                  <p className="text-xs font-black uppercase tracking-tighter">{profile?.displayName || 'Admin Console'}</p>
                  <p className="text-[10px] text-white/20 font-mono">Master Protocol</p>
               </div>
            </div>
         </div>
      </aside>

      <main className="flex-1 p-8 lg:p-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <header className="flex flex-col md:row items-center justify-between gap-8 mb-12">
             <div>
                <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter mb-2 italic">Neural <span className="text-neon-green">Intelligence</span> Overview</h1>
                <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">Monitoring 245 active sub-systems globally.</p>
             </div>
             
             <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                   <Input 
                    placeholder="Search neural logs..." 
                    className="pl-12 bg-white/5 border-white/10 rounded-xl h-12 text-xs focus:border-neon-green"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                   />
                </div>
                <Button className="h-12 w-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center p-0">
                   <Filter size={18} />
                </Button>
                <Button className="h-12 bg-neon-green text-black font-black uppercase text-[10px] tracking-widest rounded-xl px-8 hover:bg-white transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)]">
                   Export Data
                </Button>
             </div>
          </header>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
             <StatBox icon={<DollarSign />} label="Net Capital Flow" value={`₹${totalRevenue.toLocaleString()}`} growth="+24.5%" trend="up" />
             <StatBox icon={<Activity />} label="Signal Strength" value="98.2%" growth="+1.2%" trend="up" />
             <StatBox icon={<LayoutGrid />} label="System blueprints" value={templates.length.toString()} growth="+5 today" trend="up" />
             <StatBox icon={<Users />} label="Neural Assets" value={users.length.toString()} growth="-2%" trend="down" />
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
             <Card className="lg:col-span-2 bg-white/5 border-white/10 rounded-[2.5rem] p-10 overflow-hidden relative group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/5 blur-[100px] -z-10 group-hover:bg-neon-green/10 transition-colors" />
                <div className="flex items-center justify-between mb-12">
                   <div>
                      <h3 className="text-xl font-black uppercase italic tracking-tighter">Revenue Trajectory</h3>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest font-black mt-1 italic">Last 7 Cycles Performance</p>
                   </div>
                   <div className="flex gap-2">
                      {['Daily', 'Weekly', 'Monthly'].map(t => (
                        <button key={t} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${t === 'Weekly' ? 'bg-white text-black' : 'text-white/20 hover:text-white hover:bg-white/5'}`}>{t}</button>
                      ))}
                   </div>
                </div>
                
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#39FF14" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10, fontWeight: 900}} dy={10} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px'}}
                        itemStyle={{color: '#39FF14', fontWeight: 900}}
                      />
                      <Area type="monotone" dataKey="revenue" stroke="#39FF14" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
             </Card>

             <Card className="bg-white/5 border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-between">
                <div>
                   <h3 className="text-xl font-black uppercase italic tracking-tighter mb-8">Niche Distribution</h3>
                   <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                         <PieChart>
                            <Pie
                              data={categoryData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {categoryData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                         </PieChart>
                      </ResponsiveContainer>
                   </div>
                </div>
                <div className="space-y-4">
                   {categoryData.map((item, i) => (
                     <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                           <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{item.name}</span>
                        </div>
                        <span className="text-xs font-mono font-bold">{Math.round((item.value / orders.length) * 100)}%</span>
                     </div>
                   ))}
                </div>
             </Card>
          </div>

          <Tabs defaultValue="orders" className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
               <TabsList className="bg-black p-0 h-auto gap-12 rounded-none">
                 <TabsTrigger value="orders" className="p-0 pb-4 h-auto bg-transparent border-b-2 border-transparent data-[state=active]:border-neon-green data-[state=active]:bg-transparent data-[state=active]:text-white rounded-none text-white/20 font-black uppercase text-xs tracking-widest transition-all">RECENT DEPLOYMENTS</TabsTrigger>
                 <TabsTrigger value="blueprints" className="p-0 pb-4 h-auto bg-transparent border-b-2 border-transparent data-[state=active]:border-neon-green data-[state=active]:bg-transparent data-[state=active]:text-white rounded-none text-white/20 font-black uppercase text-xs tracking-widest transition-all">MASTER BLUEPRINTS</TabsTrigger>
                 <TabsTrigger value="users" className="p-0 pb-4 h-auto bg-transparent border-b-2 border-transparent data-[state=active]:border-neon-green data-[state=active]:bg-transparent data-[state=active]:text-white rounded-none text-white/20 font-black uppercase text-xs tracking-widest transition-all">NEURAL ASSETS</TabsTrigger>
                 <TabsTrigger value="upload" className="p-0 pb-4 h-auto bg-transparent border-b-2 border-transparent data-[state=active]:border-neon-green data-[state=active]:bg-transparent data-[state=active]:text-white rounded-none text-white/20 font-black uppercase text-xs tracking-widest transition-all">SYNC BLUEPRINT</TabsTrigger>
               </TabsList>
               
               <div className="flex gap-2">
                  <Button variant="ghost" className="h-10 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white">View Entire Archive</Button>
                  <Button className="h-10 px-6 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest"><Download size={14} className="mr-2" /> Report</Button>
               </div>
            </div>

            <TabsContent value="orders" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
                  <table className="w-full text-left border-collapse">
                     <thead>
                        <tr className="border-b border-white/10 bg-black/50">
                           <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20">Ref Code</th>
                           <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20">Client Intel</th>
                           <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20">Niche Archetype</th>
                           <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20">Economic Flow</th>
                           <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20">Status</th>
                           <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20 italic">Override</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-white/5">
                        {orders.slice(0, 10).map((order) => {
                          const template = templates.find(t => t.id === order.templateId);
                          return (
                            <tr key={order.id} className="group hover:bg-white/[0.03] transition-all">
                               <td className="p-8">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 rounded-lg bg-neon-green/10 flex items-center justify-center text-neon-green font-mono text-xs">#</div>
                                     <span className="text-xs font-mono font-bold tracking-tighter text-white/60 uppercase">{order.id.split('-')[1]}</span>
                                  </div>
                               </td>
                               <td className="p-8">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40"><UserIcon size={14} /></div>
                                     <p className="text-xs font-black uppercase tracking-tight">Cyber Admin {order.userId.split('-')[1]}</p>
                                  </div>
                               </td>
                               <td className="p-8">
                                  <Badge variant="outline" className="border-white/10 bg-white/5 text-[9px] font-black uppercase tracking-widest py-1 px-3">
                                     {template?.businessType || 'Hybrid'}
                                  </Badge>
                               </td>
                               <td className="p-8">
                                  <span className="text-sm font-mono font-black text-white italic">₹{order.totalPrice.toLocaleString()}</span>
                               </td>
                               <td className="p-8">
                                  <div className="flex items-center gap-2">
                                     <div className={`w-2 h-2 rounded-full animate-pulse ${order.status === 'completed' ? 'bg-neon-green' : order.status === 'pending' ? 'bg-yellow-500' : 'bg-cyan-500'}`} />
                                     <span className="text-[10px] font-black uppercase tracking-[0.2em]">{order.status}</span>
                                  </div>
                               </td>
                               <td className="p-8">
                                  <button className="p-2 text-white/20 hover:text-white transition-colors"><MoreVertical size={20} /></button>
                               </td>
                            </tr>
                          );
                        })}
                     </tbody>
                  </table>
               </div>
            </TabsContent>

            <TabsContent value="blueprints">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                   {templates.slice(0, 8).map(template => (
                     <Card key={template.id} className="bg-white/5 border-white/10 rounded-3xl p-6 hover:border-white/30 transition-all cursor-default">
                        <div className="aspect-video rounded-2xl overflow-hidden mb-6 relative grayscale hover:grayscale-0 transition-all duration-500">
                           <OptimizedImage 
                            src={template.thumbnailUrl} 
                            alt={template.name}
                            className="w-full h-full object-cover" 
                            width={300}
                            height={168}
                           />
                        </div>
                        <h4 className="text-lg font-black italic uppercase italic mb-2">{template.name}</h4>
                        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-white/20">
                           <span>{template.businessType}</span>
                           <span className="text-neon-green font-mono">₹{template.price.toLocaleString()}</span>
                        </div>
                     </Card>
                   ))}
                </div>
            </TabsContent>

            <TabsContent value="upload">
               <div className="max-w-4xl mx-auto">
                  <Card className="bg-white/5 border-white/10 rounded-[2.5rem] p-10 backdrop-blur-3xl">
                     <div className="flex items-center gap-6 mb-12">
                        <div className="w-16 h-16 rounded-3xl bg-neon-green/10 border border-neon-green/20 flex items-center justify-center text-neon-green">
                           <Plus size={32} />
                        </div>
                        <div>
                           <h3 className="text-3xl font-black italic uppercase italic tracking-tighter">New Theme Sync</h3>
                           <p className="text-white/40 text-[10px] font-black uppercase tracking-widest">Inject new blueprints into the neural archive</p>
                        </div>
                     </div>
                     
                     <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="space-y-6">
                           <div>
                              <label className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-3 block">Blueprint Name</label>
                              <Input 
                                className="bg-black border-white/10 h-14 rounded-2xl" 
                                placeholder="e.g. Titan Gym" 
                                value={newBlueprint.name}
                                onChange={e => setNewBlueprint(prev => ({ ...prev, name: e.target.value }))}
                              />
                           </div>
                           <div>
                              <label className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-3 block">Niche Archetype</label>
                              <Input 
                                className="bg-black border-white/10 h-14 rounded-2xl" 
                                placeholder="e.g. GYM" 
                                value={newBlueprint.businessType}
                                onChange={e => setNewBlueprint(prev => ({ ...prev, businessType: e.target.value }))}
                              />
                           </div>
                           <div>
                              <label className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-3 block">Economic Value (INR)</label>
                              <Input 
                                className="bg-black border-white/10 h-14 rounded-2xl" 
                                placeholder="5000" 
                                type="number" 
                                value={newBlueprint.price}
                                onChange={e => setNewBlueprint(prev => ({ ...prev, price: e.target.value }))}
                              />
                           </div>
                        </div>
                        <div className="space-y-6">
                           <div 
                             onClick={() => {
                               const url = prompt("Enter Image URL (Simulation Mode):");
                               if (url) setNewBlueprint(prev => ({ ...prev, thumbnailUrl: url }));
                             }}
                             className="aspect-video rounded-3xl border border-dashed border-white/10 bg-white/[0.02] flex flex-col items-center justify-center gap-4 text-white/20 hover:bg-white/[0.05] transition-all cursor-pointer relative overflow-hidden"
                           >
                              {newBlueprint.thumbnailUrl ? (
                                <OptimizedImage src={newBlueprint.thumbnailUrl} alt="Preview" className="w-full h-full object-cover" width={400} height={225} />
                              ) : (
                                <>
                                  <Plus size={40} />
                                  <span className="text-[10px] font-black uppercase tracking-widest">Upload Master Visual</span>
                                </>
                              )}
                           </div>
                           <div>
                              <label className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-3 block">Description Matrix</label>
                              <textarea 
                                className="w-full bg-black border border-white/10 rounded-2xl h-32 p-4 text-xs focus:ring-1 focus:ring-neon-green outline-none" 
                                placeholder="Enter technical specifications..."
                                value={newBlueprint.description}
                                onChange={e => setNewBlueprint(prev => ({ ...prev, description: e.target.value }))}
                              ></textarea>
                           </div>
                        </div>
                     </div>
                     
                     <div className="flex justify-end gap-4">
                        <Button 
                          variant="ghost" 
                          className="h-14 px-10 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                          onClick={() => setNewBlueprint({ name: '', businessType: '', price: '', description: '', thumbnailUrl: '' })}
                        >
                          Discard
                        </Button>
                        <Button 
                          className="h-14 px-12 bg-neon-green text-black rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-[0_0_30px_rgba(57,255,20,0.3)]"
                          onClick={handleSyncBlueprint}
                        >
                          Deploy to Archive
                        </Button>
                     </div>
                  </Card>
               </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

function StatBox({ icon, label, value, growth, trend }: { icon: React.ReactNode, label: string, value: string, growth: string, trend: 'up' | 'down' }) {
  return (
    <Card className="bg-white/5 border-white/10 p-8 rounded-[2rem] relative overflow-hidden group hover:bg-white/[0.07] transition-all duration-500">
       <div className={`absolute -right-4 -top-4 w-24 h-24 blur-3xl opacity-10 transition-all group-hover:opacity-20 ${trend === 'up' ? 'bg-neon-green' : 'bg-red-500'}`} />
       <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 rounded-2xl bg-black border border-white/10 flex items-center justify-center text-white/40 group-hover:text-neon-green group-hover:border-neon-green/30 transition-all">
             {icon}
          </div>
          <div className={`flex items-center gap-1 text-[10px] font-black ${trend === 'up' ? 'text-neon-green/60' : 'text-red-500/60'}`}>
             <TrendingUp size={12} className={trend === 'down' ? 'rotate-180' : ''} />
             {growth}
          </div>
       </div>
       <p className="text-4xl font-black italic tracking-tighter mb-2 italic text-white/70 group-hover:text-white transition-colors">{value}</p>
       <p className="text-[10px] uppercase font-black tracking-[0.2em] text-white/20 opacity-60 italic">{label}</p>
    </Card>
  );
}

function UserIcon(props: any) {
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
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  );
}
