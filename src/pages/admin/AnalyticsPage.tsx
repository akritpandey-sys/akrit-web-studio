import React, { useState, useEffect, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { motion } from 'motion/react';
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { WebsiteTemplate, Order, UserProfile } from '../../types';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { 
  BarChart3, Activity, Users, DollarSign, TrendingUp, 
  Search, Filter, Download, LayoutGrid 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { MOCK_ORDERS } from '../../constants/orders';
import { MOCK_TEMPLATES } from '../../constants/templates';

const COLORS = ['#39FF14', '#00FFFF', '#FF00FF', '#FFD700', '#FF4500'];

export default function AnalyticsPage() {
  const [templates, setTemplates] = useState<WebsiteTemplate[]>(MOCK_TEMPLATES);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [templatesSnap, ordersSnap, usersSnap] = await Promise.all([
          getDocs(collection(db, 'templates')),
          getDocs(collection(db, 'orders')),
          getDocs(collection(db, 'users'))
        ]);
        
        if (templatesSnap.docs.length > 0) setTemplates(templatesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as WebsiteTemplate)));
        if (ordersSnap.docs.length > 0) setOrders(ordersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
        if (usersSnap.docs.length > 0) setUsers(usersSnap.docs.map(doc => ({ uid: doc.id, ...doc.data() } as unknown as UserProfile)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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
      const temp = templates.find(t => t.id === o.templateId);
      const cat = temp?.businessType || 'Other';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value })).slice(0, 5);
  }, [orders, templates]);

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);

  return (
    <AdminLayout>
      <header className="flex flex-col md:row items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter mb-2 italic">Neural <span className="text-neon-green">Intelligence</span></h1>
          <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">Monitoring global sub-system performance cycles.</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Button className="h-12 bg-white/10 border border-white/10 rounded-xl px-6 text-[10px] font-black uppercase tracking-widest hover:bg-neon-green hover:text-black transition-all">
            <Download size={18} className="mr-2" /> Export Data
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
         <StatBox icon={<DollarSign />} label="Net Capital Flow" value={`₹${totalRevenue.toLocaleString()}`} growth="+24.5%" trend="up" />
         <StatBox icon={<Activity />} label="Signal Strength" value="98.2%" growth="+1.2%" trend="up" />
         <StatBox icon={<LayoutGrid />} label="System blueprints" value={templates.length.toString()} growth="+5 today" trend="up" />
         <StatBox icon={<Users />} label="Neural Assets" value={users.length.toString()} growth="-2%" trend="down" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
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
            
            <div className="h-[350px] w-full">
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
               <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          innerRadius={70}
                          outerRadius={90}
                          paddingAngle={8}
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
    </AdminLayout>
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
