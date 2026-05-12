import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Zap, Menu, X, ArrowRight } from 'lucide-react';
import { buttonVariants } from './ui/button';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/#services' },
    { label: 'Work', path: '/#portfolio' },
    { label: 'Pricing', path: '/#pricing' },
    { label: 'AI Solutions', path: '/ai-solutions' },
    { label: 'Templates', path: '/templates' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-neon-green rounded-lg flex items-center justify-center rotate-12 group hover:rotate-0 transition-transform">
            <Zap className="text-black w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase italic">AKRIT <span className="text-neon-green">Studio</span></span>
        </NavLink>
        
        <div className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/50">
          {navItems.map((item) => (
            <NavLink 
              key={item.label}
              to={item.path} 
              className={({ isActive }) => `hover:text-white transition-colors ${isActive ? 'text-neon-green' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <NavLink to="/auth" className={cn(buttonVariants({ variant: 'ghost' }), "hidden sm:block text-white/60 hover:text-white text-xs uppercase tracking-widest font-black")}>
            Login
          </NavLink>
          <NavLink to="/auth?mode=signup" className={cn(buttonVariants(), "bg-white text-black hover:bg-neon-green transition-all rounded-xl px-6 h-10 font-black text-[10px] uppercase tracking-widest flex items-center justify-center")}>
            Join Us <ArrowRight className="ml-2 w-3 h-3" />
          </NavLink>
          <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-black border-b border-white/10 p-8 space-y-4 flex flex-col animate-in slide-in-from-top duration-300">
           {navItems.map((item) => (
            <NavLink 
              key={item.label}
              to={item.path} 
              className="text-lg font-bold hover:text-neon-green"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink 
            to="/auth" 
            className="text-lg font-bold hover:text-neon-green pt-4 border-t border-white/10"
            onClick={() => setIsOpen(false)}
          >
            Login
          </NavLink>
        </div>
      )}
    </nav>
  );
}
