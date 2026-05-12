import * as React from 'react';
import { NavLink } from 'react-router-dom';
import { Instagram, Github, Mail, Zap } from 'lucide-react';
import { Button, buttonVariants } from './ui/button';
import { cn } from '../lib/utils';

export function Footer() {
  return (
    <footer className="pt-32 pb-12 px-6 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 mb-32">
          <div>
            <div className="flex items-center gap-2 mb-8">
               <Zap className="text-neon-green" />
               <span className="text-2xl font-black tracking-tighter italic uppercase">AKRIT STUDIO</span>
            </div>
            <h5 className="text-4xl font-black mb-8 italic uppercase tracking-tighter">READY TO BUILD THE FUTURE?</h5>
            <p className="text-white/40 text-lg mb-12 max-w-md">
              Let's collaborate on your next big idea. Our team is ready to scale your vision to infinity.
            </p>
            <div className="flex gap-4">
              <Button className="rounded-xl h-12 px-8 bg-white text-black hover:bg-neon-green font-bold uppercase text-xs tracking-widest">Connect Engineers</Button>
              <div className="flex items-center gap-4 ml-8">
                <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all border border-white/10"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all border border-white/10"><Github className="w-5 h-5" /></a>
                <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all border border-white/10"><Mail className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h6 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-white">RESOURCES</h6>
              <ul className="space-y-4 text-sm text-white/40 font-bold uppercase tracking-widest">
                <li><NavLink to="/templates" className="hover:text-neon-green transition-colors">Blueprints</NavLink></li>
                <li><NavLink to="/ai-solutions" className="hover:text-neon-green transition-colors">AI Core</NavLink></li>
                <li><NavLink to="/pricing" className="hover:text-neon-green transition-colors">Economics</NavLink></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-white">OFFICES</h6>
              <p className="text-sm text-white/40 leading-[2] font-medium tracking-tight">
                CYBER CITY, PHASE 2<br />
                DIGITAL DISTRICT, 10001<br />
                GLOBAL HEADQUARTERS
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:row items-center justify-between gap-8 pt-12 border-t border-white/5 text-[10px] text-white/20 tracking-[0.3em] font-mono uppercase">
          <p>&copy; 2026 AKRIT WEB STUDIO. ALL SYSTEMS OPERATIONAL.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Protocol</a>
            <a href="#" className="hover:text-white">Master Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
