import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { Order, WebsiteTemplate } from '../../types';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Search, ShoppingBag, MoreVertical, ExternalLink } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { MOCK_ORDERS } from '../../constants/orders';
import { MOCK_TEMPLATES } from '../../constants/templates';

export default function DeploymentsPage() {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [templates, setTemplates] = useState<WebsiteTemplate[]>(MOCK_TEMPLATES);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersSnap, templatesSnap] = await Promise.all([
          getDocs(collection(db, 'orders')),
          getDocs(collection(db, 'templates'))
        ]);
        
        if (ordersSnap.docs.length > 0) {
          setOrders(ordersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
        }
        if (templatesSnap.docs.length > 0) {
          setTemplates(templatesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as WebsiteTemplate)));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.userId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <header className="flex flex-col md:row items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter mb-2 italic">Active <span className="text-neon-green">Deployments</span></h1>
          <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">Tracking live architectural clusters.</p>
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
          <Input 
            placeholder="Search clusters..." 
            className="pl-12 bg-white/5 border-white/10 rounded-xl h-12 text-xs focus:border-neon-green"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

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
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-20 text-center">
                  <ShoppingBag size={48} className="mx-auto mb-6 text-white/10" />
                  <p className="text-white/40 font-black uppercase tracking-widest text-xs">No deployments detected in the neural field.</p>
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => {
                const template = templates.find(t => t.id === order.templateId);
                return (
                  <tr key={order.id} className="group hover:bg-white/[0.03] transition-all">
                    <td className="p-8">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-neon-green/10 flex items-center justify-center text-neon-green font-mono text-xs">#</div>
                        <span className="text-xs font-mono font-bold tracking-tighter text-white/60 uppercase">{order.id.slice(-6)}</span>
                      </div>
                    </td>
                    <td className="p-8">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 uppercase text-[10px] font-bold">{order.userId.charAt(0)}</div>
                        <p className="text-xs font-black uppercase tracking-tight">{order.userId.slice(0, 12)}...</p>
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
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-white/20 hover:text-white transition-colors"><ExternalLink size={18} /></button>
                        <button className="p-2 text-white/20 hover:text-white transition-colors"><MoreVertical size={18} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
