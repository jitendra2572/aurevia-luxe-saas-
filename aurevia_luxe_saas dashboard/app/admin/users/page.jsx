"use client";
import { Users, Search, Ban, CheckCircle, Mail, MoreVertical, Loader2, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from 'react';
import UniversalExportButton from "@/components/admin/UniversalExportButton";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/users');
      if (!res.ok) throw new Error('Failed to fetch members');
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleUserStatus = async (user) => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: user.id,
          is_active: !user.is_active,
          role: user.role
        })
      });
      if (res.ok) {
        setUsers(users.map(u => u.id === user.id ? { ...u, is_active: !u.is_active } : u));
      }
    } catch (err) {
      alert('Failed to update user status');
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportColumns = [
    { header: 'Member ID', key: 'user_id' },
    { header: 'Name', key: 'name' },
    { header: 'Email', key: 'email' },
    { header: 'Role', key: 'role' },
    { header: 'Status', key: 'is_active', format: (val) => val === 1 ? 'Active' : 'Blocked' },
    { header: 'Joined', key: 'created_at', format: (val) => new Date(val).toLocaleDateString() }
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
             <Users className="h-8 w-8 text-gold" />
             Members
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage and moderate your community base.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <UniversalExportButton 
            data={users} 
            columns={exportColumns} 
            filename="Aurevia_Members_Report"
            title="Aurevia Luxe Member Base"
            subtitle="Confidential Member Information"
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-black p-4 rounded-3xl border border-gray-100 dark:border-gray-900 shadow-sm">
         <div className="flex items-center gap-2 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-transparent px-5 py-3 w-full md:w-96 transition-all focus-within:ring-2 ring-gold/20">
            <Search className="h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search members by name or email..." 
              className="w-full bg-transparent text-sm outline-none dark:text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <button 
           onClick={fetchUsers}
           className="p-3 rounded-2xl border border-gray-100 hover:bg-white dark:border-gray-800 dark:hover:bg-gray-900 transition-all group"
         >
           <RefreshCw className={cn("h-4 w-4 text-gray-400 group-hover:text-gold transition-colors", loading && "animate-spin")} />
         </button>
      </div>

      <div className="dashboard-card !p-0 overflow-hidden shadow-premium">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 dark:bg-gray-900/40 backdrop-blur-sm border-b border-gray-100 dark:border-gray-900">
                <th className="px-8 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Member</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400 text-center">Role</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400 text-center">Status</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Joined Date</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-900/50">
              {loading && users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-20 text-center">
                     <Loader2 className="h-10 w-10 text-gold animate-spin mx-auto mb-4" />
                     <p className="text-gray-500 font-medium">Authenticating member list...</p>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-20 text-center">
                     <Users className="h-12 w-12 text-gray-200 dark:text-gray-800 mx-auto mb-4" />
                     <p className="text-gray-400 font-medium">No members found matching your luxury search.</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/30 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-gold/30 to-gold/5 flex items-center justify-center font-black text-gold text-lg shadow-sm border border-gold/10 group-hover:scale-105 transition-transform">
                            {user.avatar_url ? (
                              <img src={user.avatar_url} className="w-full h-full object-cover rounded-2xl" alt={user.name} />
                            ) : user.name.charAt(0)}
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 dark:text-white group-hover:text-gold transition-colors">{user.name}</p>
                            <p className="text-[9px] font-black text-gold/60 tracking-[0.2em] mb-1">{user.user_id}</p>
                            <p className="text-xs text-gray-500 flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-gold/50" /> {user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={cn(
                        "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.1em] shadow-sm",
                        user.role === 'admin' 
                          ? "bg-gold/10 text-gold border border-gold/20" 
                          : "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-400 border border-transparent"
                      )}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                       <div className="flex justify-center">
                          <button 
                            onClick={() => toggleUserStatus(user)}
                            className={cn(
                              "h-10 w-10 rounded-2xl flex items-center justify-center transition-all",
                              user.is_active === 1 
                                ? "bg-emerald-50 text-emerald-500 hover:bg-emerald-100 dark:bg-emerald-950/20" 
                                : "bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-950/20"
                            )}
                          >
                             {user.is_active === 1 
                               ? <CheckCircle className="h-5 w-5" /> 
                               : <Ban className="h-5 w-5" />}
                          </button>
                       </div>
                    </td>
                    <td className="px-6 py-5 text-xs font-semibold text-gray-500 dark:text-gray-400">
                        {new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-2">
                           <button className="bg-white dark:bg-black border border-gray-100 dark:border-gray-800 px-4 py-2 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400 hover:bg-gold hover:text-white hover:border-gold transition-all shadow-sm">
                             Moderate
                           </button>
                           <button className="p-2 text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                             <MoreVertical className="h-4 w-4" />
                           </button>
                       </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
