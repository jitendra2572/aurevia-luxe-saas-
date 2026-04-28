'use client';

import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Truck, 
  MapPin, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  ChevronRight,
  HelpCircle,
  Copy,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function LuxuryOrderTracking() {
  const params = useParams();
  const orderId = params.id;
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrackingInfo();
  }, [orderId]);

  const fetchTrackingInfo = async () => {
    try {
      const res = await fetch(`/api/orders/track?id=${orderId}`);
      const data = await res.json();
      setTrackingData(data);
    } catch (err) {
      console.error("Tracking Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const statusSteps = [
    { label: 'Ordered', icon: <Package />, key: ['pending', 'processing', 'shipped', 'delivered'] },
    { label: 'Packed', icon: <Package />, key: ['processing', 'shipped', 'delivered'] },
    { label: 'Shipped', icon: <Truck />, key: ['shipped', 'delivered'] },
    { label: 'Delivered', icon: <CheckCircle />, key: ['delivered'] }
  ];

  if (loading) return <div className="h-screen flex items-center justify-center font-serif text-3xl">Locating Your Masterpiece...</div>;

  const order = trackingData?.order || {};
  const currentStatus = order.order_status || 'pending';
  const trackingEvents = trackingData?.events || [];

  return (
    <div className="min-h-screen bg-[#fafafa] p-10 space-y-12 animate-in fade-in duration-1000">
      
      {/* Premium Header */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-100 pb-12">
        <div className="space-y-4">
          <Link href="/orders" className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 flex items-center gap-2 hover:text-black transition-all">
            <ArrowLeft className="w-4 h-4" /> Back to Orders
          </Link>
          <h1 className="text-6xl font-serif text-[#1a1a1a]">Order Status</h1>
          <div className="flex items-center gap-6 mt-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Order Reference</span>
              <span className="text-xl font-bold">#ORD-{orderId}</span>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Tracking Number</span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold font-mono">{order.tracking_number || 'N/A'}</span>
                {order.tracking_number && <Copy className="w-4 h-4 text-gray-300 cursor-pointer hover:text-black transition-all" />}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-0 px-8 py-4 bg-white border border-gray-100 rounded-3xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Authenticity Guaranteed</div>
            <div className="text-sm font-medium text-gray-900 leading-none">Inspected for Quality</div>
          </div>
        </div>
      </div>

      {/* Modern Status Progress Bar */}
      <div className="max-w-6xl mx-auto py-16 px-10 bg-white rounded-[3rem] shadow-2xl shadow-gray-200/50 border border-gray-50">
        <div className="relative flex justify-between items-center px-4">
          {/* Progress Line */}
          <div className="absolute left-10 right-10 top-1/2 -translate-y-1/2 h-1 bg-gray-100 -z-1" />
          <div 
             className="absolute left-10 top-1/2 -translate-y-1/2 h-1 bg-emerald-500 transition-all duration-1000 -z-1" 
             style={{ width: `${(statusSteps.findIndex(s => s.key.includes(currentStatus)) / (statusSteps.length-1)) * 100}%` }}
          />

          {statusSteps.map((step, idx) => {
            const isCompleted = step.key.includes(currentStatus);
            const isCurrent = step.key[0] === currentStatus;
            
            return (
              <div key={idx} className="flex flex-col items-center gap-6 z-10">
                <div className={`
                    w-20 h-20 rounded-[1.75rem] flex items-center justify-center transition-all duration-700 border-4 border-white shadow-xl
                    ${isCompleted ? 'bg-emerald-600 text-white scale-110' : 'bg-gray-50 text-gray-300'}
                    ${isCurrent ? 'ring-8 ring-emerald-50' : ''}
                `}>
                  {React.cloneElement(step.icon, { className: "w-8 h-8" })}
                </div>
                <div className="text-center">
                  <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${isCompleted ? 'text-gray-900' : 'text-gray-300'}`}>
                    {step.label}
                  </span>
                  {isCurrent && <div className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest mt-1">Currently</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Details Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 pb-20">
        
        {/* Timeline Table */}
        <div className="lg:col-span-2 bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-lg">
          <h2 className="text-2xl font-serif mb-10 flex items-center gap-4">
            <Clock className="w-8 h-8 text-black" />
            Shipment History
          </h2>
          <div className="space-y-10 border-l-2 border-gray-50 ml-4 pl-10">
            {trackingEvents.map((event, idx) => (
              <div key={idx} className="relative group">
                {/* Visual Dot */}
                <div className={`absolute -left-[51px] top-1.5 w-5 h-5 rounded-full border-4 border-white shadow-md active-ring transition-all ${idx === 0 ? 'bg-emerald-500 ring-4 ring-emerald-50 scale-125' : 'bg-gray-200'}`} />
                
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <div className={`text-lg font-bold ${idx === 0 ? 'text-gray-900' : 'text-gray-400'}`}>{event.status.replace('_', ' ')}</div>
                    <div className="text-sm text-gray-500 mt-1">{event.description || 'System scan completed.'}</div>
                    <div className="text-xs text-gray-400 mt-4 flex items-center gap-2">
                       <MapPin className="w-3 h-3" /> {event.location || 'Central Sorting Hub'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900 font-mono">{new Date(event.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    <div className="text-xs text-gray-400 uppercase tracking-widest font-black leading-none">{new Date(event.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
              </div>
            ))}
            {trackingEvents.length === 0 && (
                <div className="text-gray-300 italic py-10">Waiting for courier scans... Initial status: Order Confirmed.</div>
            )}
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-10">
          <div className="bg-[#1a1a1a] p-10 rounded-[2.5rem] text-white shadow-2xl transition-all hover:-translate-y-2">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-6 opacity-40">Delivery Destination</h3>
            <div className="text-lg font-serif mb-6 leading-relaxed">
              {order.shipping_address?.street || 'Lux St.'}, {order.shipping_address?.city || 'Milan'}<br />
              {order.shipping_address?.zip || '20121'}, Italy
            </div>
            <div className="pt-8 border-t border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[9px] font-black uppercase tracking-widest opacity-40">Carrier</div>
                <div className="text-sm font-bold">Luxury Freight Intl.</div>
              </div>
              <ChevronRight className="w-6 h-6 text-emerald-400" />
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-lg text-center">
            <HelpCircle className="w-10 h-10 text-gray-200 mx-auto mb-6" />
            <h4 className="font-serif text-xl mb-4">Need Assistance?</h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-8 font-light">
              Our 24/7 Concierge is standing by to assist with your white-glove delivery experience.
            </p>
            <button className="w-full py-4 bg-gray-50 text-black font-bold text-xs rounded-2xl uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              Contact Concierge
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
