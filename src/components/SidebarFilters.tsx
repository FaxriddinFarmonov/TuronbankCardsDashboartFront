/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DashboardFilters, CardStatusStat, ResidentStat, ClientTypeStat } from '../types';
import { RefreshCw, Calendar, ChevronDown } from 'lucide-react';
import { formatUz } from './StatsGrid';

interface SidebarFiltersProps {
  filters: DashboardFilters;
  onChange: (update: Partial<DashboardFilters>) => void;
  onReset: () => void;
  isLoading: boolean;
  branches: string[];
  activePercent: number;
  cardStatusStats?: CardStatusStat[];
  residentStats?: ResidentStat[];
  clientTypeStats?: ClientTypeStat[];
}

export default function SidebarFilters({
  filters,
  onChange,
  onReset,
  isLoading,
  branches,
  cardStatusStats = [],
  residentStats = [],
  clientTypeStats = [],
}: SidebarFiltersProps) {
  const [rotated, setRotated] = useState(false);

  const handleResetClick = () => {
    setRotated(true);
    onReset();
    setTimeout(() => setRotated(false), 800);
  };

  return (
    <div className="w-full bg-white dark:bg-[#0c1a36] text-slate-800 dark:text-white border border-slate-200 dark:border-[#1d315c] rounded-xl p-4 flex flex-col gap-4 shadow-md select-none">
      
      {/* Header title */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#1b315c] pb-3">
        <span className="text-[13px] tracking-wider uppercase font-extrabold text-slate-700 dark:text-[#b4c6e7]">
          FILTERLAR
        </span>
        <span className="text-[9px] text-[#22c55e] font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full">
          Aktiv
        </span>
      </div>

      {/* Grid Controls: 1 column on mobile and desktop (since desktop sidebar is narrow), 
          and 2 columns on tablet/medium viewports */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
        {/* 1. Sana oralig'i */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">Sana oralig'i</label>
          <div className="relative flex items-center bg-slate-50 dark:bg-[#13264c] border border-slate-200 dark:border-[#233d73] rounded-lg px-3 py-2 text-xs">
            <Calendar className="w-4 h-4 text-emerald-500 dark:text-emerald-400 mr-2 shrink-0" />
            <input
              type="text"
              className="bg-transparent text-slate-800 dark:text-white outline-none w-full text-[11px] font-sans"
              value={`${filters.startDate} - ${filters.endDate}`}
              onChange={(e) => {
                const parts = e.target.value.split('-');
                if (parts.length === 2) {
                  onChange({ startDate: parts[0].trim(), endDate: parts[1].trim() });
                }
              }}
            />
          </div>
        </div>

        {/* 2. Filial */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">Filial</label>
          <div className="relative">
            <select
              className="w-full appearance-none bg-slate-50 dark:bg-[#13264c] border border-slate-200 dark:border-[#233d73] text-slate-800 dark:text-white rounded-lg px-3 py-2 text-[11px] outline-none focus:border-cyan-500 dark:focus:border-[#2b5ba3] transition cursor-pointer"
              value={filters.branch}
              onChange={(e) => onChange({ branch: e.target.value })}
            >
              <option value="Barchasi">Barchasi</option>
              {branches.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* 3. Ota filial */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">Ota filial</label>
          <div className="relative">
            <select
              className="w-full appearance-none bg-slate-50 dark:bg-[#13264c] border border-slate-200 dark:border-[#233d73] text-slate-800 dark:text-white rounded-lg px-3 py-2 text-[11px] outline-none focus:border-cyan-500 dark:focus:border-[#2b5ba3] transition cursor-pointer"
              value={filters.parentBranch}
              onChange={(e) => onChange({ parentBranch: e.target.value })}
            >
              <option value="Barchasi">Barchasi</option>
              <option value="Bosh Ofis">Bosh Ofis</option>
              <option value="Amaliyot Boshqarmasi">Amaliyot Boshqarmasi</option>
              <option value="Toshkent mintaqaviy filiali">Toshkent mintaqaviy filiali</option>
            </select>
            <ChevronDown className="absolute right-3 top-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* 4. Karta turi */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">Karta turi</label>
          <div className="relative">
            <select
              className="w-full appearance-none bg-slate-50 dark:bg-[#13264c] border border-slate-200 dark:border-[#233d73] text-slate-800 dark:text-white rounded-lg px-3 py-2 text-[11px] outline-none focus:border-cyan-500 dark:focus:border-[#2b5ba3] transition cursor-pointer"
              value={filters.cardType}
              onChange={(e) => onChange({ cardType: e.target.value })}
            >
              <option value="Barchasi">Barchasi</option>
              <option value="HUMO">HUMO</option>
              <option value="UZCARD">UZCARD</option>
              <option value="VISA">VISA</option>
              <option value="MASTER">MASTER</option>
              <option value="VIRTUAL">VIRTUAL</option>
            </select>
            <ChevronDown className="absolute right-3 top-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* 5. Mijoz turi */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">Mijoz turi</label>
          <div className="relative">
            <select
              className="w-full appearance-none bg-slate-50 dark:bg-[#13264c] border border-slate-200 dark:border-[#233d73] text-slate-800 dark:text-white rounded-lg px-3 py-2 text-[11px] outline-none focus:border-cyan-500 dark:focus:border-[#2b5ba3] transition cursor-pointer"
              value={filters.clientType}
              onChange={(e) => onChange({ clientType: e.target.value })}
            >
              <option value="Barchasi">Barchasi</option>
              <option value="Jismoniy shaxs">Jismoniy shaxs</option>
              <option value="Yuridik shaxs">Yuridik shaxs</option>
              <option value="Tadbirkor">Tadbirkor</option>
            </select>
            <ChevronDown className="absolute right-3 top-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* 6. Rezidentlik */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">Rezidentlik</label>
          <div className="relative">
            <select
              className="w-full appearance-none bg-slate-50 dark:bg-[#13264c] border border-slate-200 dark:border-[#233d73] text-slate-800 dark:text-white rounded-lg px-3 py-2 text-[11px] outline-none focus:border-cyan-500 dark:focus:border-[#2b5ba3] transition cursor-pointer"
              value={filters.residency}
              onChange={(e) => onChange({ residency: e.target.value })}
            >
              <option value="Barchasi">Barchasi</option>
              <option value="Rezident">Rezident</option>
              <option value="Norezident">Norezident</option>
            </select>
            <ChevronDown className="absolute right-3 top-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* 7. Valyuta */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">Valyuta</label>
          <div className="relative">
            <select
              className="w-full appearance-none bg-slate-50 dark:bg-[#13264c] border border-slate-200 dark:border-[#233d73] text-slate-800 dark:text-white rounded-lg px-3 py-2 text-[11px] outline-none focus:border-cyan-500 dark:focus:border-[#2b5ba3] transition cursor-pointer"
              value={filters.currency}
              onChange={(e) => onChange({ currency: e.target.value })}
            >
              <option value="Barchasi">Barchasi</option>
              <option value="UZS">UZS</option>
              <option value="USD">USD</option>
            </select>
            <ChevronDown className="absolute right-3 top-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* 8. Karta holati */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">Karta holati</label>
          <div className="relative">
            <select
              className="w-full appearance-none bg-slate-50 dark:bg-[#13264c] border border-slate-200 dark:border-[#233d73] text-slate-800 dark:text-white rounded-lg px-3 py-2 text-[11px] outline-none focus:border-cyan-500 dark:focus:border-[#2b5ba3] transition cursor-pointer"
              value={filters.cardStatus}
              onChange={(e) => onChange({ cardStatus: e.target.value })}
            >
              <option value="Barchasi">Barchasi</option>
              <option value="Aktiv">Aktiv</option>
              <option value="Noaktiv">Noaktiv</option>
              <option value="Dormant">Dormant</option>
            </select>
            <ChevronDown className="absolute right-3 top-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Reset Clean Button */}
        <div className="w-full sm:col-span-2 lg:col-span-1 pt-1">
          <button
            type="button"
            disabled={isLoading}
            onClick={handleResetClick}
            className="w-full bg-[#00c56a] hover:bg-[#00ae5c] active:bg-[#009850] disabled:opacity-50 text-white rounded-lg py-2.5 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm transition duration-200"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${rotated ? 'animate-spin' : ''}`} />
            <span>Filtrlarni tozalash</span>
          </button>
        </div>
      </div>

      {/* Demographic indicators - 3 Minicharts stacked vertically in sidebar, or grid on larger viewports */}
      <div className="flex flex-col gap-3.5 border-t border-slate-100 dark:border-[#1b315c] pt-4">
        {/* Minichart 1: Karta Holati */}
        <Minichart
          title="Karta holati bo'yicha"
          data={cardStatusStats.map(s => ({
            label: s.status,
            percentage: s.percentage,
            count: s.count,
            color: s.color
          }))}
        />

        {/* Minichart 2: Rezidentlik */}
        <Minichart
          title="Rezidentlik bo'yicha"
          data={residentStats.map(s => ({
            label: s.status,
            percentage: s.percentage,
            count: s.count,
            color: s.color
          }))}
        />

        {/* Minichart 3: Mijoz turi */}
        <Minichart
          title="Mijoz turi bo'yicha"
          data={clientTypeStats.map(s => ({
            label: s.type,
            percentage: s.percentage,
            count: s.count,
            color: s.color
          }))}
        />
      </div>

    </div>
  );
}

interface MinichartProps {
  title: string;
  data: { label: string; percentage: number; count: number; color: string }[];
}

function Minichart({ title, data }: MinichartProps) {
  let accumulated = 0;
  const centerText = data[0] ? `${data[0].percentage.toFixed(0)}%` : "0%";

  return (
    <div className="bg-slate-50 dark:bg-[#061129] border border-slate-100 dark:border-[#1a2d52] rounded-xl p-3 flex flex-col gap-2.5 shadow-sm">
      <span className="text-[10px] tracking-wider font-extrabold text-slate-500 dark:text-[#8ca3cc] uppercase block border-b border-slate-150/50 dark:border-[#1a2d52]/50 pb-1">
        {title}
      </span>
      
      <div className="flex items-center justify-between gap-3 select-none">
        {/* SVG Donut */}
        <div className="relative w-[72px] h-[72px] shrink-0 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90 overflow-visible" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.91" fill="none" stroke="#f1f5f9" className="stroke-slate-100 dark:stroke-[#112140]" strokeWidth="4" />
            {data.map((item, idx) => {
              const dashArray = `${item.percentage} ${100 - item.percentage}`;
              const dashOffset = -accumulated;
              accumulated += item.percentage;
              return (
                <circle
                  key={idx}
                  cx="18"
                  cy="18"
                  r="15.91"
                  fill="none"
                  stroke={item.color}
                  strokeWidth="4.2"
                  strokeDasharray={dashArray}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-300"
                />
              );
            })}
          </svg>
          <span className="absolute text-[11px] font-bold text-slate-800 dark:text-slate-100 font-mono">{centerText}</span>
        </div>

        {/* Mini Legend List - stacked layout */}
        <div className="flex-1 flex flex-col gap-1 text-[11px] text-slate-600 dark:text-slate-300 min-w-0 pr-1">
          {data.slice(0, 4).map((item, idx) => (
            <div key={idx} className="flex items-center justify-between gap-1 w-full text-[10.5px]">
              <div className="flex items-center gap-1.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="truncate text-slate-650 dark:text-slate-350 font-semibold">{item.label}</span>
              </div>
              <span className="font-bold text-slate-850 dark:text-white font-mono shrink-0 ml-1">{formatUz(item.count)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
