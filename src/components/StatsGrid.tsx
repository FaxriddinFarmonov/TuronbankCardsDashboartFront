/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StatsData } from '../types';
import { CreditCard, CheckCircle2, AlertCircle, Monitor, Coins, DollarSign, Wallet } from 'lucide-react';

interface StatsGridProps {
  stats: StatsData;
}

// Custom Uzbek formatter for numbers (uses space as thousands separator)
export function formatUz(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export default function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2">
      {/* 1. JAMI KARTALAR */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-2.5 flex flex-col justify-between shadow-sm dark:shadow-md relative group overflow-hidden select-none">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5">
            <span className="text-[9px] tracking-wider font-extrabold text-slate-500 dark:text-[#8a9dbf] uppercase">JAMI KARTALAR</span>
            <div className="text-[17px] sm:text-[18px] xl:text-[19px] font-extrabold text-slate-850 dark:text-white tracking-tight font-sans">
              {formatUz(stats.totalCards)}
            </div>
          </div>
          <div className="p-1.5 bg-blue-50 dark:bg-[#1b2d55] rounded-md text-blue-500 dark:text-blue-400 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <CreditCard className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-center gap-1 mt-1.5">
          <span className="text-[9px] bg-blue-550/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 px-1 rounded font-bold leading-none">100%</span>
          <span className="text-[9px] text-slate-500 dark:text-slate-400 leading-none">Jami hisobdan</span>
        </div>
      </div>

      {/* 2. AKTIV KARTALAR */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-2.5 flex flex-col justify-between shadow-sm dark:shadow-md relative group overflow-hidden select-none">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5">
            <span className="text-[9px] tracking-wider font-extrabold text-slate-500 dark:text-[#8a9dbf] uppercase">AKTIV KARTALAR</span>
            <div className="text-[17px] sm:text-[18px] xl:text-[19px] font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight font-sans">
              {formatUz(stats.activeCards)}
            </div>
          </div>
          <div className="p-1.5 bg-emerald-50 dark:bg-[#11322f] rounded-md text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-center gap-1 mt-1.5">
          <span className="text-[9px] bg-emerald-555/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-1 rounded font-bold leading-none">
            {stats.activeCardsPercent}%
          </span>
          <span className="text-[9px] text-slate-500 dark:text-slate-400 leading-none">Operatsiyali</span>
        </div>
      </div>

      {/* 3. NOAKTIV KARTALAR */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-2.5 flex flex-col justify-between shadow-sm dark:shadow-md relative group overflow-hidden select-none">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5">
            <span className="text-[9px] tracking-wider font-extrabold text-slate-500 dark:text-[#8a9dbf] uppercase">NOAKTIV KARTALAR</span>
            <div className="text-[17px] sm:text-[18px] xl:text-[19px] font-extrabold text-rose-600 dark:text-rose-400 tracking-tight font-sans">
              {formatUz(stats.inactiveCards)}
            </div>
          </div>
          <div className="p-1.5 bg-rose-50 dark:bg-[#33111c] rounded-md text-rose-600 dark:text-rose-400 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <AlertCircle className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-center gap-1 mt-1.5">
          <span className="text-[9px] bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 px-1 rounded font-bold leading-none">
            {stats.inactiveCardsPercent}%
          </span>
          <span className="text-[9px] text-slate-500 dark:text-slate-400 leading-none">Harakatsiz</span>
        </div>
      </div>

      {/* 4. VIRTUAL KARTALAR */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-2.5 flex flex-col justify-between shadow-sm dark:shadow-md relative group overflow-hidden select-none">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5">
            <span className="text-[9px] tracking-wider font-extrabold text-slate-500 dark:text-[#8a9dbf] uppercase">VIRTUAL KARTALAR</span>
            <div className="text-[17px] sm:text-[18px] xl:text-[19px] font-extrabold text-cyan-600 dark:text-cyan-400 tracking-tight font-sans">
              {formatUz(stats.virtualCards)}
            </div>
          </div>
          <div className="p-1.5 bg-cyan-50 dark:bg-[#102d41] rounded-md text-cyan-600 dark:text-cyan-400 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Monitor className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-center gap-1 mt-1.5">
          <span className="text-[9px] bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 px-1 rounded font-bold leading-none">
            {stats.virtualCardsPercent}%
          </span>
          <span className="text-[9px] text-slate-500 dark:text-slate-400 leading-none">Virtual ulushi</span>
        </div>
      </div>

      {/* 5. QOLDIQ (UZS) */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-2.5 flex flex-col justify-between shadow-sm dark:shadow-md relative group overflow-hidden select-none">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5 min-w-0">
            <span className="text-[9px] tracking-wider font-extrabold text-slate-500 dark:text-[#8a9dbf] uppercase">QOLDIQ (UZS)</span>
            <div 
              className="text-[14px] sm:text-[15px] xl:text-[16px] font-extrabold text-slate-850 dark:text-white tracking-tight leading-none truncate"
              title={`${formatUz(stats.balanceUzs)} UZS`}
            >
              {stats.balanceUzs >= 1000000000 
                ? (stats.balanceUzs / 1000000000).toFixed(2).replace('.', ',') + ' mlrd'
                : formatUz(stats.balanceUzs)
              }
            </div>
          </div>
          <div className="p-1.5 bg-amber-50 dark:bg-[#3c3012] rounded-md text-amber-600 dark:text-[#e5b326] shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Coins className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[9px] font-bold text-amber-600 dark:text-[#eed060]">So'm</span>
          <span className="text-[8.5px] text-slate-500 dark:text-[#8a9dbf] truncate leading-none" title={`Jami: ${formatUz(stats.balanceUzs)} UZS`}>
            {stats.balanceUzs >= 1000000000 ? `${formatUz(Math.round(stats.balanceUzs / 1000000))} mln` : "Jami balans"}
          </span>
        </div>
      </div>

      {/* 6. QOLDIQ (USD) */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-2.5 flex flex-col justify-between shadow-sm dark:shadow-md relative group overflow-hidden select-none">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5">
            <span className="text-[9px] tracking-wider font-extrabold text-slate-500 dark:text-[#8a9dbf] uppercase">QOLDIQ (USD)</span>
            <div className="text-[16px] sm:text-[17px] xl:text-[18px] font-extrabold text-sky-600 dark:text-sky-400 tracking-tight leading-none">
              {formatUz(stats.balanceUsd)}
            </div>
          </div>
          <div className="p-1.5 bg-sky-50 dark:bg-[#122e4d] rounded-md text-sky-600 dark:text-sky-400 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <DollarSign className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[9px] font-bold text-sky-600 dark:text-sky-400">USD</span>
          <span className="text-[8.5px] text-slate-400 dark:text-slate-500 leading-none">Valyuta balansi</span>
        </div>
      </div>

      {/* 7. O'RTACHA QOLDIQ (UZS) */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-2.5 flex flex-col justify-between shadow-sm dark:shadow-md relative group overflow-hidden select-none">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5">
            <span className="text-[9px] tracking-wider font-extrabold text-slate-500 dark:text-[#8a9dbf] uppercase">O'RT. QOLDIQ (UZS)</span>
            <div className="text-[16px] sm:text-[17px] xl:text-[18px] font-extrabold text-yellow-600 dark:text-[#e5b326] tracking-tight leading-none">
              {formatUz(stats.avgBalanceUzs)}
            </div>
          </div>
          <div className="p-1.5 bg-yellow-50 dark:bg-[#372b0c] text-yellow-600 dark:text-yellow-500 rounded-md shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Wallet className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[9px] font-bold text-yellow-650 dark:text-[#e5b326]">So'm</span>
          <span className="text-[8px] text-slate-500 dark:text-slate-400 font-mono leading-none truncate">1 qadam / Karta...</span>
        </div>
      </div>

      {/* 8. O'RTACHA QOLDIQ (USD) */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-2.5 flex flex-col justify-between shadow-sm dark:shadow-md relative group overflow-hidden select-none">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5">
            <span className="text-[9px] tracking-wider font-extrabold text-slate-500 dark:text-[#8a9dbf] uppercase">O'RT. QOLDIQ (USD)</span>
            <div className="text-[16px] sm:text-[17px] xl:text-[18px] font-extrabold text-cyan-600 dark:text-cyan-400 tracking-tight leading-none">
              {stats.avgBalanceUsd.toFixed(1).replace('.', ',')}
            </div>
          </div>
          <div className="p-1.5 bg-cyan-50 dark:bg-[#0c2f38] text-cyan-600 dark:text-cyan-400 rounded-md shrink-0 group-hover:scale-105 transition-transform duration-300">
            <DollarSign className="w-4 h-4 animate-pulse" />
          </div>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[9px] font-bold text-cyan-600 dark:text-cyan-400">USD</span>
          <span className="text-[8.5px] text-slate-500 dark:text-slate-400 leading-none">Xorijiy val.</span>
        </div>
      </div>
    </div>
  );
}
