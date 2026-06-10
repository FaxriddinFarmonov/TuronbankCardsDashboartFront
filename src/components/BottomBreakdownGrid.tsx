/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DashboardData } from '../types';
import { formatUz } from './StatsGrid';
import { Users2, Landmark, TrendingUp, CreditCard, Clock } from 'lucide-react';

interface BottomBreakdownGridProps {
  data: DashboardData;
}

export default function BottomBreakdownGrid({ data }: BottomBreakdownGridProps) {
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null);
  const [hoveredBalance, setHoveredBalance] = useState<number | null>(null);
  const [hoveredActivity, setHoveredActivity] = useState<number | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);
  const [hoveredExpire, setHoveredExpire] = useState<number | null>(null);

  // Grab values from processed data
  const { 
    clientSegments, 
    balanceCategories, 
    activityPeriods, 
    cardCategoryStats, 
    expirePeriodStats 
  } = data;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
      
      {/* 1. SEGMENTLAR BO'YICHA TAHLIL */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col justify-between h-[400px] select-none">
        <div className="flex items-center gap-2 mb-2">
          <Users2 className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
          <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] uppercase">
            SEGMENTLAR BO'YICHA TAHLIL
          </span>
        </div>
        
        <div className="flex-1 flex flex-col justify-around py-1 gap-2">
          {clientSegments.map((item, idx) => (
            <div
              key={idx}
              className="space-y-1.5 cursor-pointer group"
              onMouseEnter={() => setHoveredSegment(idx)}
              onMouseLeave={() => setHoveredSegment(null)}
            >
              <div className="flex justify-between items-center text-[11px] text-slate-600 dark:text-slate-300">
                <span className="font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-450 transition">{item.name}</span>
                <span className="font-bold text-slate-800 dark:text-white font-mono">{item.percentage}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-[#132446] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400 text-right font-mono transition group-hover:text-slate-700 dark:group-hover:text-slate-200">
                {formatUz(item.count)} ta karta
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. BALANS BO'YICHA KATEGORIYA (UZS) */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col justify-between h-[400px] select-none">
        <div className="flex items-center gap-2 mb-2">
          <Landmark className="w-3.5 h-3.5 text-amber-550 text-amber-500 dark:text-[#eed060]" />
          <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] uppercase">
            BALANS KATEGORIYALARI (UZS)
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-around py-1 gap-2">
          {balanceCategories.map((item, idx) => (
            <div
              key={idx}
              className="space-y-1.5 cursor-pointer group"
              onMouseEnter={() => setHoveredBalance(idx)}
              onMouseLeave={() => setHoveredBalance(null)}
            >
              <div className="flex justify-between items-center text-[11px] text-slate-600 dark:text-slate-300">
                 <span className="font-semibold truncate max-w-[130px] group-hover:text-amber-500 dark:group-hover:text-amber-450 transition">{item.range}</span>
                <span className="font-bold text-slate-800 dark:text-white font-mono">
                  {item.percentage < 0.1 && item.percentage > 0 ? item.percentage.toFixed(2) : item.percentage.toFixed(1)}%
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-[#132446] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, item.percentage)}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400 text-right font-mono transition group-hover:text-slate-700 dark:group-hover:text-slate-200">
                {formatUz(item.cardsCount)} ta karta
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. AKTIVLIK DAVRI BO'YICHA TAHLIL */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col justify-between h-[400px] select-none">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
          <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] uppercase">
            AKTIVLIK DAVRI TAHLILI
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-around py-1 gap-2">
          {activityPeriods.map((item, idx) => (
            <div
              key={idx}
              className="space-y-1.5 cursor-pointer group"
              onMouseEnter={() => setHoveredActivity(idx)}
              onMouseLeave={() => setHoveredActivity(null)}
            >
              <div className="flex justify-between items-center text-[11px] text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-slate-700 dark:text-slate-200 group-hover:text-emerald-500 dark:group-hover:text-emerald-450 transition">{item.period}</span>
                <span className="font-bold text-slate-800 dark:text-white font-mono">{item.percentage.toFixed(1)}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-[#132446] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400 text-right font-mono transition group-hover:text-slate-700 dark:group-hover:text-slate-200">
                {formatUz(item.cardsCount)} ta karta
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. KARTA KATEGORIYA STATISTIKASI */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col justify-between h-[400px] select-none">
        <div className="flex items-center gap-2 mb-2">
          <CreditCard className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
          <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] whitespace-nowrap uppercase font-sans">
            KARTA KATEGORIYA STATISTIKASI
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-around py-1 gap-2">
          {cardCategoryStats.map((item, idx) => (
            <div
              key={idx}
              className="space-y-1.5 cursor-pointer group"
              onMouseEnter={() => setHoveredCategory(idx)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <div className="flex justify-between items-center text-[11px] text-slate-600 dark:text-slate-300">
                <span className="font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-450 transition truncate">{item.category}</span>
                <span className="font-bold text-slate-800 dark:text-white font-mono">{item.percentage.toFixed(2)}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-[#132446] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400 text-right font-mono transition group-hover:text-slate-700 dark:group-hover:text-slate-200">
                {formatUz(item.cardsCount)} ta karta
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. MUDDATI TUGASHI BO'YICHA TAHLIL */}
      <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col justify-between h-[400px] select-none">
        <div className="flex items-center gap-2 mb-2 border-b border-slate-100 dark:border-[#1b315c]/60 pb-1">
          <Clock className="w-3.5 h-3.5 text-rose-505 text-rose-500 dark:text-rose-400" />
          <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] whitespace-nowrap uppercase font-sans">
            MUDDATI TUGASHI BO'YICHA TAHLIL
          </span>
        </div>

        {/* Dynamic horizontal grid view */}
        <div className="flex-1 flex flex-col justify-between py-1 min-h-[220px]">
          {/* Main bars portion */}
          <div className="flex-grow flex flex-col justify-around py-1 relative">
            
            {/* Absolute background dashed gridlines */}
            <div className="absolute left-[92px] right-2 top-0 bottom-0 flex justify-between pointer-events-none">
              {[3000, 4000, 5000, 6000, 7000, 8000].map((val) => (
                <div 
                  key={val} 
                  className="h-full border-r border-slate-100 dark:border-[#1d3056]/40 border-dashed"
                  style={{ width: '1px' }}
                />
              ))}
            </div>

            {/* List items */}
            {expirePeriodStats
              .filter(item => item.period !== "0 kundan oshgan")
              .map((item, idx) => {
              // Map count relative to a scale of 3000 to 8000
              const minCount = 3000;
              const maxCount = 8000;
              const widthPct = Math.max(0, Math.min(100, ((item.count - minCount) / (maxCount - minCount)) * 100));
              const barColor = "#2563eb";

              return (
                <div 
                  key={idx} 
                  className="flex items-center gap-2 relative z-10 py-1.5 cursor-pointer group"
                  onMouseEnter={() => setHoveredExpire(idx)}
                  onMouseLeave={() => setHoveredExpire(null)}
                >
                  {/* Category labels */}
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 w-20 text-right pr-2 truncate font-medium group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">
                    {item.period}
                  </span>

                  {/* Horizontal track, bar and counts */}
                  <div className="flex-grow h-3.5 relative flex items-center pr-10">
                    {/* Track background */}
                    <div className="absolute inset-y-0 left-0 right-10 bg-slate-100/40 dark:bg-[#132446]/20 rounded-sm pointer-events-none" />

                    {/* Colored bar */}
                    {widthPct > 0 && (
                      <div
                        className="absolute h-full rounded-sm opacity-80 transition-all duration-500"
                        style={{ 
                          width: `calc(${widthPct}% - 1px)`,
                          backgroundColor: barColor 
                        }}
                      />
                    )}

                    {/* Numeric Count */}
                    <span 
                      className="absolute text-slate-800 dark:text-white font-bold font-mono text-[11px] transition-all duration-300"
                      style={{ left: `calc(${widthPct}% + 6px)` }}
                    >
                      {item.count.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Grid labels at bottom (aligned precisely) */}
          <div className="flex text-[9px] text-slate-400 dark:text-[#8a9dbf]/70 font-mono mt-2 pt-1 border-t border-slate-200 dark:border-[#1d3056]/30 relative z-10">
            {/* Horizontal padding offsets corresponding to the labels of w-20 + GAP gap-2 */}
            <div className="w-[88px]" />
            
            <div className="flex-grow flex justify-between pr-2">
              {[3000, 4000, 5000, 6000, 7000, 8000].map((val) => (
                <span key={val} className="w-8 text-center -ml-4">{val}</span>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
