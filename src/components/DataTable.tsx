/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BranchRecord } from '../types';
import { Search, ChevronLeft, ChevronRight, FileSpreadsheet } from 'lucide-react';

interface DataTableProps {
  performanceData: BranchRecord[];
}

// Special comma-separated format for numbers as shown in the screenshot
export function formatWithCommas(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Fixed decimal place formatter for averages (e.g., 357,839.0)
export function formatWithCommasAndDecimal(num: number): string {
  const parts = num.toFixed(1).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

// Special format for USD balances with 2 decimal places (e.g., 70,260.41)
export function formatUsd(num: number): string {
  const parts = num.toFixed(2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

export default function DataTable({ performanceData }: DataTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Search filter
  const filteredData = performanceData.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination bounds
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Summation row calculations is based on ALL matched entries for the dashboard consistency
  const sumTotalCards = filteredData.reduce((acc, curr) => acc + curr.totalCards, 0);
  const sumActiveCards = filteredData.reduce((acc, curr) => acc + curr.activeCards, 0);
  const overallActivePct = sumTotalCards > 0 ? (sumActiveCards / sumTotalCards) * 100 : 0;

  const sumHumoSoni = filteredData.reduce((acc, curr) => acc + curr.humoSoni, 0);
  const sumHumoAktiv = filteredData.reduce((acc, curr) => acc + curr.humoAktiv, 0);

  const sumUzcardSoni = filteredData.reduce((acc, curr) => acc + curr.uzcardSoni, 0);
  const sumUzcardAktiv = filteredData.reduce((acc, curr) => acc + curr.uzcardAktiv, 0);

  const sumVisaSoni = filteredData.reduce((acc, curr) => acc + curr.visaSoni, 0);
  const sumVisaAktiv = filteredData.reduce((acc, curr) => acc + curr.visaAktiv, 0);

  const sumMasterSoni = filteredData.reduce((acc, curr) => acc + curr.masterSoni, 0);
  const sumMasterAktiv = filteredData.reduce((acc, curr) => acc + curr.masterAktiv, 0);

  const sumBalanceUzs = filteredData.reduce((acc, curr) => acc + curr.balanceUzs, 0);
  const avgBalanceUzsOverall = sumTotalCards > 0 ? Math.round(sumBalanceUzs / sumTotalCards) : 0;
  const sumBalanceUsd = filteredData.reduce((acc, curr) => acc + curr.balanceUsd, 0);

  const sumDormantUzsCount = filteredData.reduce((acc, curr) => acc + (curr.dormantUzsCount || 0), 0);
  const overallDormantUzsPct = sumTotalCards > 0 ? (sumDormantUzsCount / sumTotalCards) * 100 : 0;

  const sumDormantUsdCount = filteredData.reduce((acc, curr) => acc + (curr.dormantUsdCount || 0), 0);
  const overallDormantUsdPct = sumTotalCards > 0 ? (sumDormantUsdCount / sumTotalCards) * 100 : 0;

  const handleExportExcel = () => {
    const excelTemplate = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <!--[if gte mso 9]>
        <xml>
          <x:ExcelWorkbook>
            <x:ExcelWorksheets>
              <x:ExcelWorksheet>
                <x:Name>Turonbank Kartalar</x:Name>
                <x:WorksheetOptions>
                  <x:DisplayGridlines/>
                </x:WorksheetOptions>
              </x:ExcelWorksheet>
            </x:ExcelWorksheets>
          </x:ExcelWorkbook>
        </xml>
        <![endif]-->
        <meta http-equiv="content-type" content="text/plain; charset=UTF-8"/>
        <style>
          table { border-collapse: collapse; font-family: 'Segoe UI', Arial, sans-serif; font-size: 11px; }
          td, th { border: 1px solid #1d3056; padding: 6px; }
          .title { font-size: 16px; font-weight: bold; color: #ffffff; background-color: #0b1730; text-align: center; padding: 12px; }
          .header-main { background-color: #10203f; color: #ffffff; font-weight: bold; text-align: center; }
          .header-sub-blue { background-color: #2563eb; color: #ffffff; font-weight: bold; text-align: center; }
          .header-sub-green { background-color: #059669; color: #ffffff; font-weight: bold; text-align: center; }
          .header-sub-purple { background-color: #7c3aed; color: #ffffff; font-weight: bold; text-align: center; }
          .header-sub-orange { background-color: #ea580c; color: #ffffff; font-weight: bold; text-align: center; }
          .header-sub-red { background-color: #dc2626; color: #ffffff; font-weight: bold; text-align: center; }
          
          .header-cat-main { background-color: #1e2e4f; color: #ffffff; font-weight: bold; text-align: center; }
          .header-cat-sub { background-color: #047857; color: #ffffff; font-weight: bold; text-align: center; }
          .header-cat-indigo { background-color: #6d28d9; color: #ffffff; font-weight: bold; text-align: center; }
          .header-cat-brown { background-color: #c2410c; color: #ffffff; font-weight: bold; text-align: center; }
          .header-cat-maroon { background-color: #b91c1c; color: #ffffff; font-weight: bold; text-align: center; }
          .header-cat-deep { background-color: #0d1c3a; color: #a5b4fc; font-weight: bold; text-align: center; }
          
          .row-even { background-color: #0b1730; color: #cbd5e1; }
          .row-odd { background-color: #0f2142; color: #cbd5e1; }
          .row-total { background-color: #12244a; color: #ffffff; font-weight: bold; }
          
          .text-left { text-align: left; }
          .text-center { text-align: center; }
          .text-right { text-align: right; }
          
          .num-blue { color: #2563eb; font-weight: bold; }
          .num-emerald { color: #059669; }
          .num-emerald-bold { color: #059669; font-weight: bold; background-color: rgba(5,150,105,0.15); }
          .num-purple { color: #7c3aed; font-weight: bold; }
          .num-purple-sub { color: #6d28d9; }
          .num-rose { color: #dc2626; }
          .num-rose-bold { color: #dc2626; font-weight: bold; background-color: rgba(220,38,38,0.15); }
        </style>
      </head>
      <body>
        <table>
          <tr>
            <th colspan="18" class="title">FILIALLAR BO'YICHA ASOSIY MA'LUMOTLAR</th>
          </tr>
          <tr>
            <th rowspan="3" class="header-main" style="background-color: #10203f; color: #ffffff;">№</th>
            <th rowspan="3" class="header-main text-left" style="background-color: #10203f; color: #ffffff;">FILIAL</th>
            <th colspan="3" class="header-sub-blue" style="background-color: #2563eb; color: #ffffff;">JAMI KARTA</th>
            <th colspan="8" class="header-sub-green" style="background-color: #059669; color: #ffffff;">KARTA TURLARI</th>
            <th colspan="2" class="header-sub-purple" style="background-color: #7c3aed; color: #ffffff;">KARTALARDA QOLDIQ</th>
            <th colspan="2" class="header-sub-orange" style="background-color: #ea580c; color: #ffffff;">DORMANT (90 KUNDAN OSHGAN)</th>
            <th colspan="2" class="header-sub-red" style="background-color: #dc2626; color: #ffffff;">DORMANT (90 KUNDAN OSHGAN)</th>
          </tr>
          <tr>
            <th rowspan="2" class="header-cat-main" style="background-color: #1e2e4f; color: #ffffff;">SONI</th>
            <th rowspan="2" class="header-cat-main" style="background-color: #1e2e4f; color: #ffffff;">AKTIV</th>
            <th rowspan="2" class="header-cat-main" style="background-color: #1e2e4f; color: #ffffff;">AKTIVLIK %</th>
            <th colspan="2" class="header-cat-sub" style="background-color: #047857; color: #ffffff;">HUMO</th>
            <th colspan="2" class="header-cat-sub" style="background-color: #047857; color: #ffffff;">UZCARD</th>
            <th colspan="2" class="header-cat-sub" style="background-color: #047857; color: #ffffff;">VISA</th>
            <th colspan="2" class="header-cat-sub" style="background-color: #047857; color: #ffffff;">MASTER</th>
            <th rowspan="2" class="header-cat-indigo" style="background-color: #6d28d9; color: #ffffff;">UZS</th>
            <th rowspan="2" class="header-cat-indigo" style="background-color: #6d28d9; color: #ffffff;">USD</th>
            <th rowspan="2" class="header-cat-brown" style="background-color: #c2410c; color: #ffffff;">UZS</th>
            <th rowspan="2" class="header-cat-brown" style="background-color: #c2410c; color: #ffffff;">%</th>
            <th rowspan="2" class="header-cat-maroon" style="background-color: #b91c1c; color: #ffffff;">USD</th>
            <th rowspan="2" class="header-cat-maroon" style="background-color: #b91c1c; color: #ffffff;">%</th>
          </tr>
          <tr class="header-cat-deep" style="background-color: #0d1c3a; color: #a5b4fc;">
            <th>SONI</th>
            <th>AKTIV</th>
            <th>SONI</th>
            <th>AKTIV</th>
            <th>SONI</th>
            <th>AKTIV</th>
            <th>SONI</th>
            <th>AKTIV</th>
          </tr>
          
          ${filteredData.map((b, idx) => `
            <tr style="background-color: ${idx % 2 === 0 ? '#0b1730' : '#0f2142'}; color: #cbd5e1;">
              <td class="text-center">${idx + 1}</td>
              <td class="text-left">${b.name}</td>
              <td class="text-center num-blue" style="color: #2563eb; font-weight: bold;">${formatWithCommas(b.totalCards)}</td>
              <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(b.activeCards)}</td>
              <td class="text-center num-emerald-bold" style="color: #059669; font-weight: bold; background-color: rgba(5,150,105,0.15);">${b.activePercent}%</td>
              
              <td class="text-center">${formatWithCommas(b.humoSoni)}</td>
              <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(b.humoAktiv)}</td>
              
              <td class="text-center">${formatWithCommas(b.uzcardSoni)}</td>
              <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(b.uzcardAktiv)}</td>
              
              <td class="text-center">${formatWithCommas(b.visaSoni)}</td>
              <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(b.visaAktiv)}</td>
              
              <td class="text-center">${formatWithCommas(b.masterSoni)}</td>
              <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(b.masterAktiv)}</td>
              
              <td class="text-right num-purple" style="color: #7c3aed; font-weight: bold;">${formatWithCommas(b.balanceUzs)}</td>
              <td class="text-right num-purple-sub" style="color: #6d28d9;">${formatWithCommasAndDecimal(b.avgBalanceUzs)}</td>
              
              <td class="text-center num-rose" style="color: #dc2626;">${formatWithCommas(b.dormantUzsCount)}</td>
              <td class="text-center num-rose-bold" style="color: #dc2626; font-weight: bold; background-color: rgba(220,38,38,0.15);">${b.dormantUzsPercent.toFixed(1)}%</td>
              
              <td class="text-center num-rose" style="color: #dc2626;">${formatWithCommas(b.dormantUsdCount)}</td>
              <td class="text-center num-rose-bold" style="color: #dc2626; font-weight: bold; background-color: rgba(220,38,38,0.15);">${b.dormantUsdPercent.toFixed(1)}%</td>
            </tr>
          `).join('')}
          
          <tr style="background-color: #12244a; color: #ffffff; font-weight: bold;">
            <td colspan="2" class="text-center">JAMI</td>
            <td class="text-center num-blue" style="color: #2563eb; font-weight: bold;">${formatWithCommas(sumTotalCards)}</td>
            <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(sumActiveCards)}</td>
            <td class="text-center num-emerald-bold" style="color: #059669; font-weight: bold; background-color: rgba(5,150,105,0.15);">${overallActivePct.toFixed(1)}%</td>
            
            <td class="text-center">${formatWithCommas(sumHumoSoni)}</td>
            <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(sumHumoAktiv)}</td>
            
            <td class="text-center">${formatWithCommas(sumUzcardSoni)}</td>
            <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(sumUzcardAktiv)}</td>
            
            <td class="text-center">${formatWithCommas(sumVisaSoni)}</td>
            <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(sumVisaAktiv)}</td>
            
            <td class="text-center">${formatWithCommas(sumMasterSoni)}</td>
            <td class="text-center num-emerald" style="color: #059669;">${formatWithCommas(sumMasterAktiv)}</td>
            
            <td class="text-right num-purple" style="color: #7c3aed; font-weight: bold;">${formatWithCommas(sumBalanceUzs)}</td>
            <td class="text-right num-purple-sub" style="color: #6d28d9;">${formatUsd(sumBalanceUsd)}</td>
            
            <td class="text-center num-rose" style="color: #dc2626;">${formatWithCommas(sumDormantUzsCount)}</td>
            <td class="text-center num-rose-bold" style="color: #dc2626; font-weight: bold; background-color: rgba(220,38,38,0.15);">${overallDormantUzsPct.toFixed(1)}%</td>
            
            <td class="text-center num-rose" style="color: #dc2626;">${formatWithCommas(sumDormantUsdCount)}</td>
            <td class="text-center num-rose-bold" style="color: #dc2626; font-weight: bold; background-color: rgba(220,38,38,0.15);">${overallDormantUsdPct.toFixed(1)}%</td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([excelTemplate], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Turonbank_Kartalar_Monitoring_Batafsil_${new Date().toLocaleDateString().replace(/\//g, '-')}.xls`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };  return (
    <div className="bg-white dark:bg-[#0b1730] border border-slate-200 dark:border-[#1d3056] rounded-xl p-4 shadow-sm dark:shadow-md select-none flex flex-col gap-3.5 overflow-hidden">
      
      {/* Header section with Filter Title and Interactive Search & CSV Export */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2.5 border-b border-slate-100 dark:border-[#1f3763] pb-3" id="table-header-container">
        <div>
          <span className="text-xs font-bold tracking-wider text-slate-800 dark:text-slate-200 uppercase block">
            FILIALLAR BO'YICHA ASOSIY MA'LUMOTLAR
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-normal mt-0.5">
            Filiallar kesimida karta turlari va aktivlik ko'rsatkichlari
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Search bar */}
          <div className="relative flex items-center bg-slate-50 dark:bg-[#132446] border border-slate-200 dark:border-[#233d73] rounded px-2.5 py-1 text-[11px] w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-slate-400 mr-1.5 shrink-0" />
            <input
              type="text"
              placeholder="Filial bo'yicha qidirish..."
              className="bg-transparent text-slate-850 dark:text-white outline-none w-full placeholder-slate-400 text-[11px]"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Export Click */}
          <button
            onClick={handleExportExcel}
            title="Excel eksport qilish"
            className="p-1 px-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-[#172c54] border border-slate-200 dark:border-[#2b4475] hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 rounded text-slate-600 dark:text-slate-300 transition cursor-pointer text-[11px] flex items-center gap-1 font-medium"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Excel</span>
          </button>
        </div>
      </div>

      {/* Extreme-High Fidelity compact responsive table wrapped in customizable overflow container */}
      <div className="overflow-x-auto custom-scrollbar-horizontal scrollbar-thin border border-slate-200 dark:border-[#1d2f53] rounded" id="main-data-table-wrapper">
        <table className="w-full text-left font-sans text-[10px] text-slate-700 dark:text-slate-300 min-w-[1300px] border-collapse bg-white dark:bg-[#0b1730]">
          <thead>
            {/* ROW 1 CATEGORY HEADS */}
            <tr className="text-white text-[9.5px] font-bold uppercase tracking-wide text-center">
              <th className="py-2 px-1 bg-[#10203f] border border-[#1d2f53] w-9" rowSpan={3}>№</th>
              <th className="py-2 px-3 bg-[#10203f] border border-[#1d2f53] text-left w-64" rowSpan={3}>FILIAL</th>
              <th className="py-1 px-1 bg-[#2563eb] border border-[#1d2f53]" colSpan={3}>JAMI KARTA</th>
              <th className="py-1 px-1 bg-[#059669] border border-[#1d2f53]" colSpan={8}>KARTA TURLARI</th>
              <th className="py-1 px-1 bg-[#7c3aed] border border-[#1d2f53]" colSpan={2}>KARTALARDA QOLDIQ</th>
              <th className="py-1 px-1 bg-[#ea580c] border border-[#1d2f53]" colSpan={2}>DORMANT (90 KUNDAN OSHGAN)</th>
              <th className="py-1 px-1 bg-[#dc2626] border border-[#1d2f53]" colSpan={2}>DORMANT (90 KUNDAN OSHGAN)</th>
            </tr>
            {/* ROW 2 INTRA-HEADERS */}
            <tr className="text-white text-[9px] font-bold uppercase tracking-wider text-center">
              {/* JAMI KARTA headers - rowspan to Row 3 */}
              <th className="py-1.5 px-0.5 bg-[#1e2e4f] border border-[#1d2f53]" rowSpan={2}>SONI</th>
              <th className="py-1.5 px-0.5 bg-[#1e2e4f] border border-[#1d2f53]" rowSpan={2}>AKTIV</th>
              <th className="py-1.5 px-0.5 bg-[#1e2e4f] border border-[#1d2f53] border-r border-[#172b53]" rowSpan={2}>AKTIVLIK %</th>

              {/* KARTA TURLARI groups */}
              <th className="py-0.5 px-0.5 bg-[#047857] border border-[#1d2f53]" colSpan={2}>HUMO</th>
              <th className="py-0.5 px-0.5 bg-[#047857] border border-[#1d2f53]" colSpan={2}>UZCARD</th>
              <th className="py-0.5 px-0.5 bg-[#047857] border border-[#1d2f53]" colSpan={2}>VISA</th>
              <th className="py-0.5 px-0.5 bg-[#047857] border border-[#1d2f53]" colSpan={2}>MASTER</th>

              {/* KARTALARDA QOLDIQ headers */}
              <th className="py-1.5 px-1 bg-[#6d28d9] border border-[#1d2f53]" rowSpan={2}>UZS</th>
              <th className="py-1.5 px-1 bg-[#6d28d9] border border-[#1d2f53]" rowSpan={2}>USD</th>

              {/* DORMANT UZS (first group) */}
              <th className="py-1.5 px-0.5 bg-[#c2410c] border border-[#1d2f53]" rowSpan={2}>UZS</th>
              <th className="py-1.5 px-0.5 bg-[#c2410c] border border-[#1d2f53]" rowSpan={2}>%</th>

              {/* DORMANT USD (second group) */}
              <th className="py-1.5 px-0.5 bg-[#b91c1c] border border-[#1d2f53]" rowSpan={2}>USD</th>
              <th className="py-1.5 px-0.5 bg-[#b91c1c] border border-[#1d2f53]" rowSpan={2}>%</th>
            </tr>
            {/* ROW 3 SUB-HEADERS FOR TYPES */}
            <tr className="text-[#a5b4fc] text-[8px] font-bold uppercase tracking-wider text-center bg-[#0d1c3a]">
              <th className="py-0.5 px-0.5 border border-[#1d2f53]">SONI</th>
              <th className="py-0.5 px-0.5 border border-[#1d2f53]">AKTIV</th>
              
              <th className="py-0.5 px-0.5 border border-[#1d2f53]">SONI</th>
              <th className="py-0.5 px-0.5 border border-[#1d2f53]">AKTIV</th>
              
              <th className="py-0.5 px-0.5 border border-[#1d2f53]">SONI</th>
              <th className="py-0.5 px-0.5 border border-[#1d2f53]">AKTIV</th>
              
              <th className="py-0.5 px-0.5 border border-[#1d2f53]">SONI</th>
              <th className="py-0.5 px-0.5 border border-[#1d2f53]">AKTIV</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-[#172b53]/80">
            {paginatedData.length > 0 ? (
              paginatedData.map((b, idx) => {
                const globalRowNumber = (currentPage - 1) * rowsPerPage + idx + 1;
                const isEven = idx % 2 === 0;
                
                return (
                  <tr
                    key={b.id}
                    className={`text-[10px] hover:bg-slate-50/80 dark:hover:bg-[#1a2d54] transition-colors duration-100 ${
                      isEven ? 'bg-white dark:bg-[#0b1730]' : 'bg-slate-50/30 dark:bg-[#0f2142]/60'
                    }`}
                  >
                    {/* Index */}
                    <td className="py-1.5 px-1 text-center font-mono text-slate-450 dark:text-slate-400 border border-slate-100 dark:border-[#172b53]/80">
                      {globalRowNumber}
                    </td>
                    
                    {/* Branch Name */}
                    <td className="py-1.5 px-2 font-medium text-slate-800 dark:text-slate-200 tracking-tight text-left border border-slate-100 dark:border-[#172b53]/80 select-all truncate max-w-[200px]" title={b.name}>
                      {b.name}
                    </td>
                    
                    {/* JAMI KARTA */}
                    <td className="py-1.5 px-1 text-center font-mono text-blue-600 dark:text-blue-300 font-semibold border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.totalCards)}
                    </td>
                    <td className="py-1.5 px-1 text-center font-mono text-emerald-600 dark:text-emerald-400 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.activeCards)}
                    </td>
                    <td className="py-1.5 px-1 text-center font-mono font-bold text-emerald-600 dark:text-emerald-450 bg-emerald-500/5 border border-slate-100 dark:border-[#172b53]/80">
                      {b.activePercent}%
                    </td>
                    
                    {/* HUMO */}
                    <td className="py-1.5 px-1 text-center font-mono text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.humoSoni)}
                    </td>
                    <td className="py-1.5 px-1 text-center font-mono text-emerald-650 dark:text-emerald-550 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.humoAktiv)}
                    </td>
                    
                    {/* UZCARD */}
                    <td className="py-1.5 px-1 text-center font-mono text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.uzcardSoni)}
                    </td>
                    <td className="py-1.5 px-1 text-center font-mono text-emerald-650 dark:text-emerald-555 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.uzcardAktiv)}
                    </td>
                    
                    {/* VISA */}
                    <td className="py-1.5 px-1 text-center font-mono text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.visaSoni)}
                    </td>
                    <td className="py-1.5 px-1 text-center font-mono text-emerald-655 dark:text-emerald-555 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.visaAktiv)}
                    </td>
                    
                    {/* MASTER */}
                    <td className="py-1.5 px-1 text-center font-mono text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.masterSoni)}
                    </td>
                    <td className="py-1.5 px-1 text-center font-mono text-emerald-655 dark:text-emerald-555 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.masterAktiv)}
                    </td>
                    
                    {/* QOLDIQ SUMMA */}
                    <td className="py-1.5 px-2 text-right font-mono text-purple-600 dark:text-[#c084fc] font-semibold border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.balanceUzs)}
                    </td>
                    
                    {/* QOLDIQ USD */}
                    <td className="py-1.5 px-2 text-right font-mono text-[#a855f7] dark:text-[#c084fc] font-semibold border border-slate-100 dark:border-[#172b53]/80">
                      {formatUsd(b.balanceUsd)}
                    </td>
                    
                    {/* DORMANT UZS COUNT */}
                    <td className="py-1.5 px-1 text-center font-mono text-rose-600 dark:text-rose-400 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.dormantUzsCount || 0)}
                    </td>
                    
                    {/* DORMANT UZS % */}
                    <td className="py-1.5 px-1 text-center font-mono text-rose-600 dark:text-rose-400 font-bold bg-rose-500/5 border border-slate-100 dark:border-[#172b53]/80">
                      {(b.dormantUzsPercent || 0).toFixed(1)}%
                    </td>

                    {/* DORMANT USD COUNT */}
                    <td className="py-1.5 px-1 text-center font-mono text-rose-600 dark:text-rose-400 border border-slate-100 dark:border-[#172b53]/80">
                      {formatWithCommas(b.dormantUsdCount || 0)}
                    </td>
                    
                    {/* DORMANT USD % */}
                    <td className="py-1.5 px-1 text-center font-mono text-rose-600 dark:text-rose-400 font-bold bg-rose-500/5 border border-slate-100 dark:border-[#172b53]/80">
                      {(b.dormantUsdPercent || 0).toFixed(1)}%
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={19} className="py-6 text-center text-slate-500 dark:text-slate-400 font-medium bg-white dark:bg-[#0b1730]">
                  Qidiruv parametrlari bo'yicha ma'lumot topilmadi
                </td>
              </tr>
            )}

            {/* TOTALS row */}
            <tr className="bg-slate-100 dark:bg-[#12244a] text-[10px] font-bold text-slate-800 dark:text-white uppercase border-t border-slate-200 dark:border-[#2d4d8c]">
              <td className="py-2.5 px-2 text-center border border-slate-200 dark:border-[#1d2f53]" colSpan={2}>
                JAMI
              </td>
              
              {/* JAMI KARTA Totals */}
              <td className="py-2.5 px-1 text-center font-mono text-blue-600 dark:text-blue-300 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumTotalCards)}
              </td>
              <td className="py-2.5 px-1 text-center font-mono text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumActiveCards)}
              </td>
              <td className="py-2.5 px-1 text-center font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-slate-200 dark:border-[#1d2f53]">
                {overallActivePct.toFixed(1)}%
              </td>

              {/* Humo Totals */}
              <td className="py-2.5 px-1 text-center font-mono text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumHumoSoni)}
              </td>
              <td className="py-2.5 px-1 text-center font-mono text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumHumoAktiv)}
              </td>

              {/* Uzcard Totals */}
              <td className="py-2.5 px-1 text-center font-mono text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumUzcardSoni)}
              </td>
              <td className="py-2.5 px-1 text-center font-mono text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumUzcardAktiv)}
              </td>

              {/* Visa Totals */}
              <td className="py-2.5 px-1 text-center font-mono text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumVisaSoni)}
              </td>
              <td className="py-2.5 px-1 text-center font-mono text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumVisaAktiv)}
              </td>

              {/* Master Totals */}
              <td className="py-2.5 px-1 text-center font-mono text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumMasterSoni)}
              </td>
              <td className="py-2.5 px-1 text-center font-mono text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumMasterAktiv)}
              </td>

              {/* Qoldiq Summa Total */}
              <td className="py-2.5 px-2 text-right font-mono text-purple-600 dark:text-[#c084fc] border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumBalanceUzs)}
              </td>

              {/* Qoldiq USD Total */}
              <td className="py-2.5 px-2 text-right font-mono text-[#a855f7] dark:text-[#d8b4fe] border border-slate-200 dark:border-[#1d2f53]">
                {formatUsd(sumBalanceUsd)}
              </td>

              {/* Dormant UZS count Total */}
              <td className="py-2.5 px-1 text-center font-mono text-rose-600 dark:text-rose-400 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumDormantUzsCount)}
              </td>

              {/* Dormant UZS % Total */}
              <td className="py-2.5 px-1 text-center font-mono text-rose-600 dark:text-rose-400 bg-rose-500/15 border border-slate-200 dark:border-[#1d2f53]">
                {overallDormantUzsPct.toFixed(1)}%
              </td>

              {/* Dormant USD count Total */}
              <td className="py-2.5 px-1 text-center font-mono text-rose-600 dark:text-rose-400 border border-slate-200 dark:border-[#1d2f53]">
                {formatWithCommas(sumDormantUsdCount)}
              </td>

              {/* Dormant USD % Total */}
              <td className="py-2.5 px-1 text-center font-mono text-rose-600 dark:text-rose-400 bg-rose-500/15 border border-slate-200 dark:border-[#1d2f53]">
                {overallDormantUsdPct.toFixed(1)}%
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium pt-1.5" id="table-pagination-controls">
          <span>
            Ko'rsatilmoqda <strong className="text-slate-800 dark:text-slate-200">{(currentPage - 1) * rowsPerPage + 1}</strong> dan{' '}
            <strong className="text-slate-800 dark:text-slate-200">
              {Math.min(currentPage * rowsPerPage, filteredData.length)}
            </strong>{' '}
            gacha, jami <strong className="text-slate-800 dark:text-slate-200">{filteredData.length}</strong> tadan
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 px-2 bg-slate-105 hover:bg-slate-200 bg-slate-100 border border-slate-200 dark:bg-[#12244a] dark:border-[#1d3566] text-slate-700 dark:text-slate-300 rounded hover:text-slate-900 dark:hover:text-white disabled:opacity-40 transition cursor-pointer text-[11px]"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 font-semibold text-slate-700 dark:text-slate-300">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 px-2 bg-slate-105 hover:bg-slate-200 bg-slate-100 border border-slate-200 dark:bg-[#12244a] dark:border-[#1d3566] text-slate-700 dark:text-slate-300 rounded hover:text-slate-900 dark:hover:text-white disabled:opacity-40 transition cursor-pointer text-[11px]"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
