import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { MessageSquare, Send, User, Zap, Search } from 'lucide-react';
import { ScrollArea } from '../../components/ui/scroll-area';

const MOCK_CHATS = [
  { id: 1, user: 'shiva@akrit.com', lastMsg: 'Need help with Titan Gym template', time: '5m ago', unread: true },
  { id: 2, user: 'ankit@tech.com', lastMsg: 'Payment failed for Deluxe edition', time: '12m ago', unread: false },
  { id: 3, user: 'rahul@biz.com', lastMsg: 'How to integrate AI features?', time: '1h ago', unread: false }
];

export default function SupportPage() {
  const [activeChat, setActiveChat] = useState(MOCK_CHATS[0]);
  const [message, setMessage] = useState('');

  return (
    <AdminLayout>
      <header className="mb-12">
        <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter mb-2 italic">Neural <span className="text-neon-green">Support</span> Core</h1>
        <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">Real-time bridge to active human clusters.</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8 h-[700px]">
        <Card className="bg-white/5 border-white/10 rounded-[2.5rem] p-6 flex flex-col">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
            <Input 
              placeholder="Search conversations..." 
              className="pl-12 bg-black border-white/10 rounded-xl h-12 text-xs"
            />
          </div>
          
          <ScrollArea className="flex-1">
            <div className="space-y-4 pr-4">
              {MOCK_CHATS.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setActiveChat(chat)}
                  className={`w-full p-6 rounded-3xl text-left border transition-all ${
                    activeChat.id === chat.id 
                      ? 'bg-neon-green/10 border-neon-green/20' 
                      : 'bg-black/40 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40 truncate shrink-0 max-w-[120px]">{chat.user}</span>
                    <span className="text-[8px] font-mono text-white/20 uppercase">{chat.time}</span>
                  </div>
                  <p className={`text-xs font-bold truncate ${activeChat.id === chat.id ? 'text-white' : 'text-white/60'}`}>{chat.lastMsg}</p>
                  {chat.unread && ! (activeChat.id === chat.id) && (
                    <div className="mt-3 flex items-center gap-2">
                      <div className="w-2 h-2 bg-neon-green rounded-full shadow-[0_0_10px_rgba(57,255,20,0.5)]" />
                      <span className="text-[8px] font-black uppercase tracking-widest text-neon-green">New Signal</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>
        </Card>

        <Card className="lg:col-span-2 bg-white/5 border-white/10 rounded-[2.5rem] flex flex-col overflow-hidden relative">
          <div className="p-8 border-b border-white/5 flex items-center justify-between bg-black/40 backdrop-blur-md">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-neon-green/10 flex items-center justify-center text-neon-green">
                <User size={24} />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest">{activeChat.user}</h3>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse" />
                  <span className="text-[10px] text-white/40 font-black uppercase tracking-widest italic">Connection Established</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" className="text-white/20 hover:text-white uppercase text-[10px] font-black tracking-widest">Protocol Handover</Button>
          </div>

          <ScrollArea className="flex-1 p-8">
            <div className="space-y-6">
              <div className="flex justify-start">
                <div className="max-w-[70%] p-6 bg-white/5 border border-white/10 rounded-3xl rounded-tl-none">
                  <p className="text-xs text-white/60 leading-relaxed italic">{activeChat.lastMsg}</p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="max-w-[70%] p-6 bg-neon-green text-black rounded-3xl rounded-tr-none">
                  <p className="text-xs font-bold leading-relaxed">System administrator reviewing neural request. Standby for resolution protocol.</p>
                </div>
              </div>
            </div>
          </ScrollArea>

          <div className="p-8 bg-black/40 border-t border-white/5">
            <div className="relative group">
              <Input 
                placeholder="Synchronize response..." 
                className="bg-black border-white/10 h-16 pl-6 pr-16 rounded-2xl text-xs focus:border-neon-green transition-all"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button 
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-neon-green text-black rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:scale-110 active:scale-95 transition-all"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
