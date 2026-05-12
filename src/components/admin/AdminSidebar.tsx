import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Zap, Activity, ShoppingBag, LayoutGrid, 
  Users, MessageSquare, Bell, Settings, LogOut
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { auth } from '../../services/firebase';

const menuItems = [
  { icon: <Activity className="w-5 h-5" />, label: 'Analytics', href: '/admin/analytics' },
  { icon: <ShoppingBag className="w-5 h-5" />, label: 'Deployments', href: '/admin/deployments' },
  { icon: <LayoutGrid className="w-5 h-5" />, label: 'Blueprints', href: '/admin/blueprints' },
  { icon: <Users className="w-5 h-5" />, label: 'Users', href: '/admin/users' },
  { icon: <MessageSquare className="w-5 h-5" />, label: 'Chat Support', href: '/admin/support' },
  { icon: <Bell className="w-5 h-5" />, label: 'Alerts', href: '/admin/alerts' },
  { icon: <Settings className="w-5 h-5" />, label: 'System Settings', href: '/admin/settings' }
];

export function AdminSidebar() {
  const { profile } = useAuth();

  return (
    <aside className="w-20 lg:w-64 border-r border-white/5 flex flex-col bg-black/50 backdrop-blur-3xl sticky top-0 h-screen">
      <div className="p-8 pb-12 flex items-center justify-center lg:justify-start gap-3">
        <NavLink to="/admin" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-neon-green rounded-xl flex items-center justify-center rotate-12">
            <Zap className="text-black" size={24} />
          </div>
          <span className="text-xl font-black italic uppercase tracking-tighter hidden lg:block">Control <span className="text-neon-green">Panel</span></span>
        </NavLink>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) => `
              flex items-center justify-center lg:justify-start gap-4 p-4 rounded-2xl transition-all group
              ${isActive 
                ? 'bg-neon-green/10 text-neon-green border border-neon-green/10' 
                : 'text-white/40 hover:bg-white/5 hover:text-white'
              }
            `}
          >
            <div className="group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <span className="text-xs font-black uppercase tracking-widest hidden lg:block">
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5 mt-auto">
        <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 overflow-hidden mb-4">
          <div className="w-10 h-10 rounded-xl bg-neon-green/20 flex items-center justify-center text-neon-green flex-shrink-0">
             <Users size={20} />
          </div>
          <div className="hidden lg:block truncate">
             <p className="text-xs font-black uppercase tracking-tighter">{profile?.displayName || 'Admin'}</p>
             <p className="text-[10px] text-white/20 font-mono">Master Protocol</p>
          </div>
        </div>
        <button 
          onClick={() => auth.signOut()}
          className="w-full flex items-center justify-center lg:justify-start gap-4 p-4 rounded-2xl text-white/40 hover:bg-red-500/10 hover:text-red-500 transition-all font-black uppercase text-[10px] tracking-widest"
        >
          <LogOut size={20} />
          <span className="hidden lg:block">Terminate Sync</span>
        </button>
      </div>
    </aside>
  );
}
