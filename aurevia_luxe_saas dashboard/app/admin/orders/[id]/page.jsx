"use client";
import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Package, 
  Truck, 
  CheckCircle, 
  CreditCard, 
  User, 
  MapPin, 
  Mail, 
  Phone,
  Printer,
  Download,
  Loader2
} from 'lucide-react';
import Link from 'next/link';
import { cn, formatCurrency } from '@/lib/utils';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function OrderDetailPage({ params }) {
  const { id } = params;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch('/api/admin/orders');
        if (res.ok) {
          const allOrders = await res.json();
          const found = allOrders.find(o => String(o.id) === id);
          setOrder(found);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const downloadInvoice = () => {
    if (!order) return;

    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(24);
    doc.setTextColor(172, 145, 91); // Gold
    doc.text('AUREVIA LUXE', 105, 20, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text('ESTATE INVOICE & AUTHENTICITY CERTIFICATE', 105, 28, { align: 'center' });

    // Order Info
    doc.setTextColor(0);
    doc.setFontSize(10);
    doc.text(`Invoice No: INV-ORD-${order.id}`, 20, 45);
    doc.text(`Date: ${new Date(order.created_at).toLocaleDateString()}`, 20, 50);
    doc.text(`Status: ${order.status.toUpperCase()}`, 20, 55);

    // Customer
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('CLIENT INFORMATION', 20, 70);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Name: ${order.user_name || 'Valued Client'}`, 20, 78);
    doc.text(`Email: ${order.email || 'Private'}`, 20, 83);
    doc.text(`Address: ${order.address || 'On File'}`, 20, 88);

    // Payment
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('ACQUISITION DETAILS', 120, 70);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Payment: ${order.payment_method || 'Secured'}`, 120, 78);
    doc.text(`Currency: USD`, 120, 83);
    doc.text(`Confirmation: ${order.payment_status || 'Verified'}`, 120, 88);

    // Items Table
    const tableData = (order.items || []).map(item => [
      item.product_name || 'Masterpiece Artifact',
      item.variant_value || '-',
      item.quantity,
      formatCurrency(item.price_at_purchase),
      formatCurrency(item.price_at_purchase * item.quantity)
    ]);

    autoTable(doc, {
      startY: 100,
      head: [['ARTIFACT', 'SPECIFICATION', 'QTY', 'UNIT PRICE', 'TOTAL']],
      body: tableData,
      headStyles: { fillColor: [0, 0, 0], textColor: 255 },
      foot: [['', '', '', 'FINAL AMOUNT', formatCurrency(order.final_amount)]],
      footStyles: { fillColor: [172, 145, 91], textColor: 255, fontStyle: 'bold' },
      styles: { fontSize: 9, cellPadding: 4 }
    });

    // Signature Area
    const finalY = doc.lastAutoTable.finalY + 30;
    doc.setFontSize(10);
    doc.text('Authorized Signature:', 140, finalY);
    doc.setDrawColor(200);
    doc.line(140, finalY + 2, 190, finalY + 2);
    
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text('This document serves as an official invoice and proof of ownership for the listed artifacts.', 105, finalY + 15, { align: 'center' });

    doc.save(`Aurevia_Invoice_ORD_${order.id}.pdf`);
  };

  if (loading) return (
    <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
       <Loader2 className="h-10 w-10 text-gold animate-spin" />
       <p className="text-gray-500 font-serif tracking-[0.2em] uppercase text-xs">Decrypting Order Vault...</p>
    </div>
  );

  if (!order) return (
    <div className="h-[80vh] flex flex-col items-center justify-center space-y-6">
       <Package className="h-16 w-16 text-gray-200" />
       <p className="text-gray-500">Order not found in the archives.</p>
       <Link href="/admin/orders" className="btn-secondary">Back to Orders</Link>
    </div>
  );

  return (
    <div className="space-y-8 pb-12 animate-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/orders" className="p-3 bg-gray-50 dark:bg-gray-900 rounded-2xl hover:text-gold transition-colors">
             <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
               Order #ORD-{order.id}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Acquisition confirmed on {new Date(order.created_at).toLocaleString()}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button onClick={downloadInvoice} className="btn-primary w-full sm:w-auto shadow-xl shadow-gold/20">
             <Download className="h-4 w-4" />
             Download Official Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Artifacts List */}
        <div className="lg:col-span-2 space-y-8">
           <div className="dashboard-card overflow-hidden !p-0 shadow-premium border-none">
              <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-900 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/50">
                <h3 className="font-bold flex items-center gap-2 uppercase tracking-widest text-[10px]">
                   <Package className="h-4 w-4 text-gold" />
                   Secured Artifacts
                </h3>
                <span className="text-[10px] font-black uppercase text-gray-400">{order.items?.length || 0} Pieces</span>
              </div>
              <div className="divide-y divide-gray-50 dark:divide-gray-900/50">
                {(order.items || []).map((item, idx) => (
                  <div key={idx} className="p-8 flex items-center justify-between group hover:bg-gold/[0.02] transition-colors">
                    <div className="flex items-center gap-6">
                      <div className="h-20 w-20 rounded-3xl bg-gray-100 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-center overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
                        <Package className="h-8 w-8 text-gold/30" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white text-lg">{item.product_name}</h4>
                        <div className="flex items-center gap-4 mt-1.5">
                           <span className="text-[10px] font-black uppercase tracking-widest text-gold bg-gold/5 px-2.5 py-1 rounded-lg border border-gold/10">
                              {item.variant_value || 'Original'}
                           </span>
                           <span className="text-[10px] font-bold text-gray-400 uppercase">QTY: {item.quantity}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-lg font-black text-gray-900 dark:text-white">{formatCurrency(item.price_at_purchase * item.quantity)}</p>
                       <p className="text-xs text-gray-400 font-medium">{formatCurrency(item.price_at_purchase)} / piece</p>
                    </div>
                  </div>
                ))}
              </div>
           </div>

           {/* Timeline */}
           <div className="dashboard-card border-none shadow-premium dark:bg-black/60">
              <h3 className="font-bold mb-8 uppercase tracking-widest text-[10px]">Logistic Lifecycle</h3>
              <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-gold before:via-gold/20 before:to-transparent">
                 <div className="relative flex items-center gap-8 group">
                    <div className="h-10 w-10 rounded-full bg-gold text-white flex items-center justify-center z-10 shadow-lg shadow-gold/30 group-hover:scale-110 transition-transform">
                       <CheckCircle className="h-5 w-5" />
                    </div>
                    <div>
                       <p className="text-sm font-bold text-gray-900 dark:text-white">Order Authenticated</p>
                       <p className="text-xs text-gray-500 mt-1">{new Date(order.created_at).toLocaleString()}</p>
                    </div>
                 </div>
                 <div className="relative flex items-center gap-8 opacity-50">
                    <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-400 flex items-center justify-center z-10">
                       <Truck className="h-5 w-5" />
                    </div>
                    <div>
                       <p className="text-sm font-bold">Logistics Dispatched</p>
                       <p className="text-xs text-gray-400 mt-1">Pending courier pickup</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Client & Finance */}
        <div className="space-y-8">
           <div className="dashboard-card border-none shadow-premium overflow-hidden !p-0">
             <div className="p-8 bg-black text-white relative group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
                   <CreditCard className="h-20 w-20" />
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold mb-4">Financial Summary</h4>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Total Valuation</span>
                    <span className="font-bold">{formatCurrency(order.total_amount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Logistics Fee</span>
                    <span className="text-emerald-500 font-bold">Included</span>
                  </div>
                  <div className="h-[1px] bg-white/10 my-4"></div>
                  <div className="flex justify-between text-xl font-black">
                    <span className="text-gold">Grand Total</span>
                    <span>{formatCurrency(order.final_amount)}</span>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                   <div className="flex items-center gap-2">
                     <span className={cn(
                       "h-2 w-2 rounded-full",
                       order.payment_status === 'paid' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                     )}></span>
                     <span className="text-[10px] font-bold uppercase tracking-widest">{order.payment_status}</span>
                   </div>
                   <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">{order.payment_method}</span>
                </div>
             </div>
           </div>

           <div className="dashboard-card border-none shadow-premium space-y-6">
              <h3 className="font-bold uppercase tracking-widest text-[10px] text-gray-400">Client Profile</h3>
              <div className="space-y-6">
                 <div className="flex items-center gap-4">
                    <div className="h-10 w-10 flex-shrink-0 bg-gold/10 rounded-xl flex items-center justify-center text-gold">
                       <User className="h-5 w-5" />
                    </div>
                    <div>
                       <p className="text-sm font-bold">{order.user_name || 'Anonymous client'}</p>
                       <p className="text-[10px] text-gray-400 uppercase tracking-widest">Global Master Account</p>
                    </div>
                 </div>
                 <div className="space-y-4 pt-4 border-t border-gray-50 dark:border-gray-900">
                    <div className="flex items-start gap-4">
                       <Mail className="h-4 w-4 text-gray-400 mt-0.5" />
                       <p className="text-xs font-medium text-gray-600 dark:text-gray-400">{order.email}</p>
                    </div>
                    <div className="flex items-start gap-4">
                       <Phone className="h-4 w-4 text-gray-400 mt-0.5" />
                       <p className="text-xs font-medium text-gray-600 dark:text-gray-400">{order.phone || 'Not provided'}</p>
                    </div>
                    <div className="flex items-start gap-4">
                       <MapPin className="h-4 w-4 text-gold mt-0.5" />
                       <p className="text-xs font-medium text-gray-600 dark:text-gray-400 leading-relaxed">{order.address}</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
