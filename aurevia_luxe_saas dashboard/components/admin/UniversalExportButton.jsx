"use client";
import { useState } from 'react';
import { Download, FileText, Table, ChevronDown } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import Papa from 'papaparse';

/**
 * Universal Export Component
 * @param {Array} data - The array of objects to export
 * @param {Array} columns - Array of { header, key, format (optional function) }
 * @param {String} filename - Name of the downloaded file
 * @param {String} title - Title inside the PDF
 * @param {String} subtitle - Subtitle inside the PDF
 */
export default function UniversalExportButton({ 
  data = [], 
  columns = [], 
  filename = "Aurevia_Export", 
  title = "AUREVIA LUXE REPORT", 
  subtitle = "Confidential Business Data" 
}) {
  const [isOpen, setIsOpen] = useState(false);

  const exportCSV = () => {
    const csvData = data.map(item => {
      const row = {};
      columns.forEach(col => {
        row[col.header] = col.format ? col.format(item[col.key], item) : item[col.key];
      });
      return row;
    });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toLocaleDateString()}.csv`);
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
    doc.text(title, 105, 30, { align: 'center' });
    
    doc.setFontSize(8);
    doc.text(subtitle, 105, 36, { align: 'center' });

    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 42, { align: 'center' });

    // Table
    const tableHeaders = columns.map(c => c.header.toUpperCase());
    const tableBody = data.map(item => 
      columns.map(col => col.format ? col.format(item[col.key], item) : (item[col.key] || '-'))
    );

    autoTable(doc, {
      startY: 50,
      head: [tableHeaders],
      body: tableBody,
      headStyles: { 
        fillColor: [172, 145, 91], 
        textColor: 255, 
        fontStyle: 'bold',
        halign: 'center'
      },
      styles: { 
        font: 'helvetica', 
        fontSize: 8,
        cellPadding: 3
      },
      alternateRowStyles: { 
        fillColor: [250, 248, 243] 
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

    doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="btn-secondary w-full sm:w-auto flex items-center gap-2 group whitespace-nowrap"
      >
        <Download className="h-4 w-4 text-gold group-hover:scale-110 transition-transform" />
        <span>Download Report</span>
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
                <p className="font-bold whitespace-nowrap text-xs">PDF Document</p>
                <p className="text-[10px] text-gray-400 whitespace-nowrap">Official Luxury Catalog</p>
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
                <p className="font-bold whitespace-nowrap text-xs">CSV Spreadsheet</p>
                <p className="text-[10px] text-gray-400 whitespace-nowrap">Raw Data Analysis</p>
              </div>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
