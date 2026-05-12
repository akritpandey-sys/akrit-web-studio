import React from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Card } from '../../components/ui/card';
import { Bell, ShieldAlert, Zap, Activity, Info, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';

const MOCK_ALERTS = [
  { id: 1, type: 'critical', title: 'Neural Breach Attempt', time: '2m ago', desc: 'Multiple failed login attempts from unknown IP sector.' },
  { id: 2, type: 'warning', title: 'High Resource Load', time: '15m ago', desc: 'AI Core is operating at 92% capacity. Scaling recommended.' },
  { id: 3, type: 'info', title: 'System Batch Update', time: '1h ago', desc: 'Protocol version 4.2 successfully deployed to all clusters.' },
  { id: 4, type: 'success', title: 'Sync Successful', time: '3h ago', desc: 'Database sync with Firebase Global Archive completed.' }
];

export default function AlertsPage() {
  return (
    <AdminLayout>
      <header className="flex flex-col md:row items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter mb-2 italic">Neural <span className="text-neon-green">Alerts</span></h1>
          <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">Critical system signatures and status logs.</p>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <Button variant="outline" className="h-12 border-white/10 rounded-xl px-6 text-[10px] font-black uppercase tracking-widest text-white/40">Clear Finished</Button>
          <Button className="h-12 bg-white/5 border border-white/10 rounded-xl px-6 text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><Filter size={16} /> Filters</Button>
        </div>
      </header>

      <div className="grid gap-6">
        {MOCK_ALERTS.map((alert) => (
          <Card 
            key={alert.id}
            className={`bg-white/5 border p-8 rounded-[2rem] flex items-center gap-8 group hover:bg-white/[0.08] transition-all ${
              alert.type === 'critical' ? 'border-red-500/20' : 
              alert.type === 'warning' ? 'border-yellow-500/20' :
              alert.type === 'success' ? 'border-neon-green/20' : 'border-white/10'
            }`}
          >
            <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shrink-0 ${
              alert.type === 'critical' ? 'bg-red-500/10 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 
              alert.type === 'warning' ? 'bg-yellow-500/10 text-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.2)]' :
              alert.type === 'success' ? 'bg-neon-green/10 text-neon-green shadow-[0_0_20px_rgba(57,255,20,0.2)]' : 
              'bg-cyan-500/10 text-cyan-500'
            }`}>
              {alert.type === 'critical' ? <ShieldAlert size={32} /> : 
               alert.type === 'warning' ? <Zap size={32} /> :
               alert.type === 'success' ? <Activity size={32} /> : <Info size={32} />}
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-black uppercase tracking-tighter italic">{alert.title}</h3>
                <span className="text-[10px] font-mono text-white/20 uppercase font-black">{alert.time}</span>
              </div>
              <p className="text-xs text-white/40 leading-relaxed max-w-2xl font-medium">{alert.desc}</p>
            </div>

            <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-white">Ignore</Button>
              <Button className="bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest px-6 h-11">Resolve</Button>
            </div>
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}
