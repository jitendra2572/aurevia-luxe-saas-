'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Ban, 
  Search, 
  Trash2, 
  Plus, 
  Smartphone, 
  Globe, 
  Phone, 
  MapPin, 
  Activity,
  AlertTriangle,
  History,
  ShieldCheck,
  MoreVertical,
  Filter
} from 'lucide-react';

export default function FraudDashboard() {
  const [logs, setLogs] = useState([]);
  const [blacklist, setBlacklist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('logs'); // 'logs' or 'blacklist'
  const [showAddBlock, setShowAddBlock] = useState(false);
  const [newBlock, setNewBlock] = useState({ type: 'IP', value: '', reason: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const logsRes = await fetch('/api/admin/fraud');
      const blRes = await fetch('/api/admin/blacklist');
      
      const logsData = await logsRes.json();
      const blData = await blRes.json();

      setLogs(logsData.logs || []);
      setBlacklist(blData.blacklist || []);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBlock = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/blacklist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBlock)
      });
      if (res.ok) {
        setShowAddBlock(false);
        setNewBlock({ type: 'IP', value: '', reason: '' });
        fetchData();
      }
    } catch (err) {
      console.error("Add Block Error:", err);
    }
  };

  const handleDeleteBlock = async (id) => {
    if (!confirm("Are you sure you want to lift this block?")) return;
    try {
      await fetch(`/api/admin/blacklist?id=${id}`, { method: 'DELETE' });
      fetchData();
    } catch (err) {
      console.error("Delete Block Error:", err);
    }
  };

  const getRiskColor = (score) => {
    if (score >= 70) return 'text-red-500 bg-red-50 border-red-200';
    if (score >= 40) return 'text-amber-500 bg-amber-50 border-amber-200';
    return 'text-emerald-500 bg-emerald-50 border-emerald-200';
  };

  if (loading) return <div className="flex items-center justify-center min-h-[400px]">Loading Security Data...</div>;

  return (
    <div className="max-w-[1400px] mx-auto p-8 space-y-8 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-serif text-[#1a1a1a] flex items-center gap-4">
            <ShieldAlert className="w-10 h-10 text-red-600" />
            Fraud Detection & Governance
          </h1>
          <p className="text-gray-500 mt-2 text-lg">Central hub for security monitoring and entity blacklisting.</p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('logs')}
            className={`px-6 py-3 rounded-full font-medium transition-all ${activeTab === 'logs' ? 'bg-[#1a1a1a] text-white shadow-xl scale-105' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
          >
            <History className="w-5 h-5 inline-block mr-2" />
            Security Logs
          </button>
          <button 
            onClick={() => setActiveTab('blacklist')}
            className={`px-6 py-3 rounded-full font-medium transition-all ${activeTab === 'blacklist' ? 'bg-red-600 text-white shadow-xl scale-105' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
          >
            <Ban className="w-5 h-5 inline-block mr-2" />
            Global Blacklist
          </button>
        </div>
      </div>

      {/* Stats Cards (Luxury Glassmorphism Style) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-red-100 rounded-2xl"><AlertTriangle className="text-red-600 w-6 h-6" /></div>
            <h3 className="font-medium text-gray-500">Critical Threats</h3>
          </div>
          <p className="text-3xl font-serif font-bold text-gray-900">{logs.filter(l => l.risk_score >= 70).length}</p>
          <div className="mt-2 text-xs text-red-500 font-medium">+12% from last week</div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-amber-100 rounded-2xl"><Activity className="text-amber-600 w-6 h-6" /></div>
            <h3 className="font-medium text-gray-500">Avg. Risk Score</h3>
          </div>
          <p className="text-3xl font-serif font-bold text-gray-900">
            {logs.length > 0 ? (logs.reduce((acc, curr) => acc + curr.risk_score, 0) / logs.length).toFixed(1) : '0'}
          </p>
          <div className="mt-2 text-xs text-emerald-500 font-medium">-4.2% stability</div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-black rounded-2xl"><Ban className="text-white w-6 h-6" /></div>
            <h3 className="font-medium text-gray-500">Blacklisted</h3>
          </div>
          <p className="text-3xl font-serif font-bold text-gray-900">{blacklist.length}</p>
          <div className="mt-2 text-xs text-gray-400">Entities globally blocked</div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-100 rounded-2xl"><ShieldCheck className="text-blue-600 w-6 h-6" /></div>
            <h3 className="font-medium text-gray-500">Verified Sellers</h3>
          </div>
          <p className="text-3xl font-serif font-bold text-gray-900">84%</p>
          <div className="mt-2 text-xs text-blue-500 font-medium">Compliance target reached</div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl overflow-hidden min-h-[600px]">
        
        {activeTab === 'logs' ? (
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-serif">Security Event Logs</h2>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search user or event..." 
                  className="pl-12 pr-6 py-3 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-black w-[300px] transition-all"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-50">
                    <th className="pb-4 font-medium text-gray-400 uppercase text-xs tracking-widest pl-4">Timestamp</th>
                    <th className="pb-4 font-medium text-gray-400 uppercase text-xs tracking-widest">User Context</th>
                    <th className="pb-4 font-medium text-gray-400 uppercase text-xs tracking-widest">Event Type</th>
                    <th className="pb-4 font-medium text-gray-400 uppercase text-xs tracking-widest text-center">Risk Score</th>
                    <th className="pb-4 font-medium text-gray-400 uppercase text-xs tracking-widest text-right pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="py-6 pl-4">
                        <div className="text-sm font-medium text-gray-900">
                          {new Date(log.created_at).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-400 uppercase tracking-tighter">
                          {new Date(log.created_at).toLocaleTimeString()}
                        </div>
                      </td>
                      <td className="py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-100 border flex items-center justify-center font-bold text-gray-500">
                            {log.full_name?.[0] || 'A'}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{log.full_name || 'Anonymous User'}</div>
                            <div className="text-xs text-gray-400">{log.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-6">
                        <span className="px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold text-gray-600 uppercase tracking-widest">
                          {log.event_type.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-6 text-center">
                        <div className={`inline-block px-4 py-1.5 rounded-full border text-sm font-bold ${getRiskColor(log.risk_score)}`}>
                          {log.risk_score} / 100
                        </div>
                      </td>
                      <td className="py-6 text-right pr-4">
                         <button className="p-3 hover:bg-white rounded-xl text-gray-400 hover:text-black transition-all shadow-sm">
                            <MoreVertical className="w-5 h-5 " />
                         </button>
                      </td>
                    </tr>
                  ))}
                  {logs.length === 0 && (
                    <tr>
                      <td colSpan="5" className="py-20 text-center text-gray-400 italic">No suspicious events recorded. System stable.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-serif">Global Blacklist</h2>
                <p className="text-sm text-gray-400">Currently active blocks across all services.</p>
              </div>
              <button 
                onClick={() => setShowAddBlock(true)}
                className="px-6 py-3 bg-[#1a1a1a] text-white rounded-2xl font-medium flex items-center gap-2 hover:bg-black transition-all hover:shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Block Entity
              </button>
            </div>

            {/* Blacklist Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blacklist.map((item) => (
                <div key={item.id} className="relative group p-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                  <button 
                    onClick={() => handleDeleteBlock(item.id)}
                    className="absolute top-4 right-4 p-3 opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>

                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-red-50 rounded-2xl text-red-600">
                      {item.type === 'IP' && <Globe className="w-6 h-6" />}
                      {item.type === 'DEVICE_ID' && <Smartphone className="w-6 h-6" />}
                      {item.type === 'MOBILE' && <Phone className="w-6 h-6" />}
                      {item.type === 'ADDRESS' && <MapPin className="w-6 h-6" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-red-600 uppercase tracking-widest mb-1">{item.type}</div>
                      <div className="font-mono text-lg font-bold text-gray-900 break-all">{item.value}</div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-500 line-clamp-2 italic mb-4">
                    "{item.reason || 'No specific reason provided.'}"
                  </div>

                  <div className="pt-4 border-t border-gray-50 text-xs text-gray-400 flex items-center gap-2">
                    <Activity className="w-3 h-3" />
                    Added on {new Date(item.created_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
              {blacklist.length === 0 && (
                <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-100 rounded-[2rem]">
                  <ShieldCheck className="w-16 h-16 text-emerald-500 mx-auto mb-4 opacity-20" />
                  <p className="text-gray-400 font-medium">No entities are currently blacklisted.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add Block Modal */}
      {showAddBlock && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in duration-300">
            <h2 className="text-3xl font-serif mb-6">Block Entity</h2>
            <form onSubmit={handleAddBlock} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Entity Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {['IP', 'DEVICE_ID', 'MOBILE', 'ADDRESS'].map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewBlock({...newBlock, type: t})}
                      className={`py-4 rounded-2xl font-bold transition-all border-2 ${newBlock.type === t ? 'border-red-600 bg-red-50 text-red-600' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Value (e.g. IP or Device ID)</label>
                <input 
                  type="text" 
                  value={newBlock.value}
                  onChange={e => setNewBlock({...newBlock, value: e.target.value})}
                  required
                  placeholder="Paste value here..." 
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-600 font-mono"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Reason for Blocking</label>
                <textarea 
                  value={newBlock.reason}
                  onChange={e => setNewBlock({...newBlock, reason: e.target.value})}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-600"
                  rows="3"
                  placeholder="Suspicious multi-account activity..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowAddBlock(false)}
                  className="flex-1 py-4 text-gray-500 font-bold hover:bg-gray-50 rounded-2xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-red-600 text-white font-bold rounded-2xl shadow-xl hover:bg-red-700 transition-all"
                >
                  Confirm Block
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
