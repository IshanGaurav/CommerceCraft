'use client';

import React, { useState } from 'react';
import { Download, Loader2, FileSpreadsheet, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

export function ExportReportButton() {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    const toastId = toast?.loading?.('Generating CSV Sales Report...');

    try {
      const { exportSalesReportCSVData } = await import('@/actions/admin-actions');
      const rows = await exportSalesReportCSVData();

      if (!rows || rows.length === 0) {
        toast?.dismiss?.(toastId);
        toast?.error?.('No sales transactions found to export.');
        setIsExporting(false);
        return;
      }

      // CSV Header
      const headers = [
        'Order ID',
        'Date (UTC)',
        'Customer Name',
        'Customer Email',
        'Items Count',
        'Total Amount ($)',
        'Order Status',
        'Payment Status',
        'Payment Provider',
        'City',
        'Country',
      ];

      // Escape CSV value
      const escapeCSV = (val: string | number) => {
        if (val === null || val === undefined) return '""';
        const str = String(val);
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return `"${str}"`;
      };

      const csvRows = [
        headers.join(','),
        ...rows.map((row) =>
          [
            escapeCSV(row.orderId),
            escapeCSV(row.date),
            escapeCSV(row.customerName),
            escapeCSV(row.customerEmail),
            escapeCSV(row.itemsCount),
            escapeCSV(row.totalAmount.toFixed(2)),
            escapeCSV(row.orderStatus),
            escapeCSV(row.paymentStatus),
            escapeCSV(row.paymentProvider),
            escapeCSV(row.city),
            escapeCSV(row.country),
          ].join(',')
        ),
      ];

      const csvContent = '\uFEFF' + csvRows.join('\r\n'); // Add BOM for Excel compatibility
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      const fileName = `commerce-craft-sales-report-${format(new Date(), 'yyyy-MM-dd')}.csv`;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast?.dismiss?.(toastId);
      toast?.success?.(`Successfully exported ${rows.length} records to CSV!`, {
        icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
      });
    } catch (err) {
      console.error('CSV Export Error:', err);
      toast?.dismiss?.(toastId);
      toast?.error?.('Failed to generate CSV export. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={isExporting}
      className="group relative inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-[length:200%_auto] px-5 py-2.5 text-xs font-extrabold tracking-wide uppercase text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 hover:bg-[position:right_center] hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
      title="Download complete sales report in CSV format"
    >
      {isExporting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Exporting...</span>
        </>
      ) : (
        <>
          <FileSpreadsheet className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          <span>Export Sales Report</span>
          <Download className="h-3.5 w-3.5 opacity-75 group-hover:opacity-100" />
        </>
      )}
    </button>
  );
}
