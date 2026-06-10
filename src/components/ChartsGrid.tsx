/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DashboardData } from '../types';
import CardTypesChart from './CardTypesChart';
import VirtualPhysicalChart from './VirtualPhysicalChart';
import MonthlyTrendChart from './MonthlyTrendChart';
import { formatUz } from './StatsGrid';

interface ChartsGridProps {
  data: DashboardData;
}

export default function ChartsGrid({ data }: ChartsGridProps) {
  // Sort head offices by percentage from /api/head-office-activity
  const activePercentOffices = data?.headOfficeActivity
    ? [...data.headOfficeActivity].sort((a, b) => b.percentage - a.percentage)
    : [];

  // Sort branches by active counts to show the top 10 from headOfficeActivity
  const sortedActiveBranches = data?.headOfficeActivity
    ? [...data.headOfficeActivity].sort((a, b) => b.activeCards - a.activeCards)
    : [];

  // Maximum value for active count normalization
  const maxActiveCount = sortedActiveBranches[0]?.activeCards || 100000;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3.5">
      {/* 1. FILIALLAR BO'YICHA AKTIVLIK % */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col h-[330px] select-none justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] uppercase block mb-2">
            FILIALLAR BO'YICHA AKTIVLIK %
          </span>
        </div>
        <div className="flex-1 overflow-y-auto pr-1 space-y-2 custom-scrollbar">
          {activePercentOffices.map((b, idx) => (
            <div key={`${b.name}-${idx}`} className="space-y-1">
              <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
                <span className="truncate font-medium max-w-[130px]">{b.name}</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono">{b.percentage}%</span>
              </div>
              <div className="h-2 w-full bg-slate-105 bg-slate-100 dark:bg-[#132446] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${b.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center text-[9px] text-slate-400 dark:text-slate-500 mt-2 border-t border-slate-100 dark:border-[#132446]/60 pt-1.5 font-mono">
          <span>0%</span>
          <span>20%</span>
          <span>40%</span>
          <span>60%</span>
          <span>80%</span>
        </div>
      </div>

      {/* 2. KARTA TURLARI BO'YICHA ULUSHI */}
      <CardTypesChart shares={data.cardTypeShares} totalCards={data.stats.totalCards} />

      {/* 3. VIRTUAL VS FIZIK KARTA */}
      <VirtualPhysicalChart data={data.virtualVsPhysical} />

      {/* 4. O'YLIK YANGI KARTALAR DINAMIKASI */}
      <MonthlyTrendChart data={data.monthlyTrends} />

      {/* 5. TOP FILIALLAR (AKTIV KARTA SONI) */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col h-[330px] select-none justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] uppercase block mb-2">
            TOP FILIALLAR (AKTIV KARTA)
          </span>
        </div>
        <div className="flex-1 overflow-y-auto pr-1 space-y-2 custom-scrollbar">
          {sortedActiveBranches.map((b, idx) => {
            const barWidth = (b.activeCards / maxActiveCount) * 105; // scaling nicely
            const clampedBarWidth = Math.min(100, barWidth);
            return (
              <div key={`${b.name}-${idx}`} className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
                  <span className="truncate font-medium max-w-[130px]">{b.name}</span>
                  <span className="font-semibold text-slate-700 dark:text-white font-mono">
                    {formatUz(b.activeCards)}
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-[#132446] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500"
                    style={{ width: `${clampedBarWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between items-center text-[9px] text-slate-400 dark:text-slate-500 mt-2 border-t border-slate-100 dark:border-[#132446]/60 pt-1.5 font-mono">
          <span>0</span>
          <span>50K</span>
          <span>100K</span>
          <span>150K</span>
        </div>
      </div>
    </div>
  );
}
