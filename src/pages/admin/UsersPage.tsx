import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { UserProfile } from '../../types';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Search, Users, Shield, ShieldAlert, MoreVertical } from 'lucide-react';
import { Input } from '../../components/ui/input';

export default function UsersPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const snap = await getDocs(collection(db, 'users'));
        setUsers(snap.docs.map(doc => ({ uid: doc.id, ...doc.data() } as UserProfile)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u => 
    u.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <header className="flex flex-col md:row items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter mb-2 italic">Neural <span className="text-neon-green">Assets</span></h1>
          <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em]">Management of human-cluster connections.</p>
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
          <Input 
            placeholder="Search assets..." 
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
               <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20">Identity</th>
               <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20">Niche Authority</th>
               <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20">Clearance</th>
               <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20">Status</th>
               <th className="p-8 text-[10px] uppercase tracking-widest font-black text-white/20 italic">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-20 text-center">
                  <Users size={48} className="mx-auto mb-6 text-white/10" />
                  <p className="text-white/40 font-black uppercase tracking-widest text-xs">No neural assets detected in this sector.</p>
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.uid} className="group hover:bg-white/[0.03] transition-all">
                  <td className="p-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 uppercase font-bold">
                        {user.displayName?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <p className="text-xs font-black uppercase tracking-tight">{user.displayName || 'Anonymous User'}</p>
                        <p className="text-[10px] text-white/20 font-mono lowercase">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-8">
                    <Badge variant="outline" className="border-white/10 bg-white/5 text-[9px] font-black uppercase tracking-widest py-1 px-3">
                      {user.businessType || 'Unassigned'}
                    </Badge>
                  </td>
                  <td className="p-8">
                    <div className="flex items-center gap-2">
                      {user.role === 'admin' ? (
                        <>
                          <Shield size={14} className="text-neon-green" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-neon-green">Master Admin</span>
                        </>
                      ) : (
                        <>
                          <ShieldAlert size={14} className="text-white/40" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Standard User</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="p-8">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">Active</span>
                    </div>
                  </td>
                  <td className="p-8">
                    <button className="p-2 text-white/20 hover:text-white transition-colors"><MoreVertical size={18} /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
