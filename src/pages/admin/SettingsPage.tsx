import React from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Shield, Globe, Bell, Zap, Database, Lock } from 'lucide-react';
import { Switch } from '../../components/ui/switch';

export default function SettingsPage() {
  return (
    <AdminLayout>
      <header className="mb-12">
        <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter mb-2 italic">Neural <span className="text-neon-green">Protocols</span></h1>
        <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">Configure global architectural parameters.</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="bg-white/5 border-white/10 rounded-[2.5rem] p-10">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-neon-green/10 flex items-center justify-center text-neon-green">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-black uppercase italic tracking-tighter">Core Security</h3>
          </div>
          
          <div className="space-y-8">
            <SettingItem title="Multi-Factor Sync" desc="Require neural signature verification for all admin overrides." />
            <SettingItem title="Threat Shield" desc="Active monitoring for malicious neural cluster patterns." checked />
            <SettingItem title="Neural Wipe" desc="Auto-clear session cache every 24 cycles of activity." />
          </div>
        </Card>

        <Card className="bg-white/5 border-white/10 rounded-[2.5rem] p-10">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-500">
              <Globe size={24} />
            </div>
            <h3 className="text-xl font-black uppercase italic tracking-tighter">Global Archive</h3>
          </div>
          
          <div className="space-y-8">
             <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-3 block">Neural API Key</label>
                <div className="relative">
                  <Input type="password" value="********************************" readOnly className="bg-black border-white/10 h-14 rounded-2xl pr-16" />
                  <Lock size={16} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20" />
                </div>
             </div>
             <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-3 block">Deployment Sector</label>
                <Input value="Asia-Southeast-1 (Neural Hub)" readOnly className="bg-black border-white/10 h-14 rounded-2xl pr-16" />
             </div>
          </div>
        </Card>

        <Card className="bg-white/5 border-white/10 rounded-[2.5rem] p-10 lg:col-span-2">
           <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-neon-green/10 flex items-center justify-center text-neon-green">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-black uppercase italic tracking-tighter">AI Core Configuration</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <SettingItem title="Auto-Theme Recommendation" desc="Enable AI to suggest blueprints during user trajectory." checked />
              <SettingItem title="Smart Support Synthesis" desc="AI-powered initial response for all support tickets." checked />
            </div>
            <div className="space-y-8">
              <SettingItem title="Economic Flow Balancer" desc="Dynamic template pricing based on neural demand." />
              <SettingItem title="Neural Performance Boost" desc="Allocate extra clusters to rendering high-fidelity UIs." checked />
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-12 flex justify-end gap-6">
        <Button variant="ghost" className="h-14 px-10 rounded-2xl font-black uppercase text-[10px] tracking-widest text-white/40">Reset to Defaults</Button>
        <Button className="h-14 px-12 bg-neon-green text-black rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-[0_0_30px_rgba(57,255,20,0.3)]">Update Protocols</Button>
      </div>
    </AdminLayout>
  );
}

function SettingItem({ title, desc, checked = false }: { title: string, desc: string, checked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-8">
      <div>
        <p className="text-sm font-black uppercase tracking-widest mb-1 italic">{title}</p>
        <p className="text-[10px] text-white/40 font-medium">{desc}</p>
      </div>
      <Switch checked={checked} className="data-[state=checked]:bg-neon-green" />
    </div>
  );
}
