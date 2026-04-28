"use client";
import { useState } from 'react';
import { Download, FileText, Table, ChevronDown } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import Papa from 'papaparse';
import { formatCurrency } from '@/lib/utils';

export default function ExportButton({ products = [] }) {
  const [isOpen, setIsOpen] = useState(false);

  const exportCSV = () => {
    const csvData = products.map(p => ({
      ID: p.id,
      Name: p.name,
      Category: p.category_name || 'Uncategorized',
      Price: p.price,
      Stock: p.stock,
      Featured: p.is_featured ? 'Yes' : 'No',
      Material: p.material || '-'
    }));

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `Aurevia_Luxe_Collection_${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsOpen(false);
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(172, 145, 91); // Gold color
    doc.text('AUREVIA LUXE', 105, 20, { align: 'center' });
    
    doc.setFontSize(14);
    doc.setTextColor(100);
    doc.text('Private Luxury Collection Catalog', 105, 30, { align: 'center' });
    
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 38, { align: 'center' });

    // Table
    const tableData = products.map(p => [
      `#PROD-${p.id}`,
      p.name,
      p.category_name || '-',
      formatCurrency(p.price),
      `${p.stock} units`
    ]);

    autoTable(doc, {
      startY: 45,
      head: [['ID', 'NAME', 'CATEGORY', 'PRICE', 'STOCK']],
      body: tableData,
      headStyles: { 
        fillColor: [172, 145, 91], 
        textColor: 255, 
        fontStyle: 'bold',
        halign: 'center'
      },
      styles: { 
        font: 'helvetica', 
        fontSize: 9,
        cellPadding: 4
      },
      alternateRowStyles: { 
        fillColor: [250, 248, 243] 
      },
      columnStyles: {
        3: { halign: 'right' },
        4: { halign: 'center' }
      }
    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(
        `Aurevia Luxe Confidential - Page ${i} of ${pageCount}`,
        doc.internal.pageSize.width / 2,
        doc.internal.pageSize.height - 10,
        { align: 'center' }
      );
    }

    doc.save(`Aurevia_Luxe_Catalog_${new Date().toISOString().split('T')[0]}.pdf`);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="btn-secondary w-full sm:w-auto flex items-center gap-2 group"
      >
        <Download className="h-4 w-4 text-gold group-hover:scale-110 transition-transform" />
        <span>Export Catalog</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-20" 
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-gray-900 shadow-premium z-30 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <button 
              onClick={exportPDF}
              className="w-full flex items-center gap-3 px-5 py-4 text-sm text-gray-700 dark:text-gray-300 hover:bg-gold/5 hover:text-gold transition-colors text-left border-b border-gray-50 dark:border-gray-900"
            >
              <div className="h-8 w-8 rounded-lg bg-red-50 dark:bg-red-950/20 flex items-center justify-center">
                <FileText className="h-4 w-4 text-red-500" />
              </div>
              <div>
                <p className="font-bold">Luxury PDF Catalog</p>
                <p className="text-[10px] text-gray-400">Best for printing & sharing</p>
              </div>
            </button>
            <button 
              onClick={exportCSV}
              className="w-full flex items-center gap-3 px-5 py-4 text-sm text-gray-700 dark:text-gray-300 hover:bg-gold/5 hover:text-gold transition-colors text-left"
            >
              <div className="h-8 w-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center">
                <Table className="h-4 w-4 text-emerald-500" />
              </div>
              <div>
                <p className="font-bold">CSV Spreadsheet</p>
                <p className="text-[10px] text-gray-400">Best for data analysis</p>
              </div>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
