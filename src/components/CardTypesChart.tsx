/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CardTypeShare } from '../types';
import { formatUz } from './StatsGrid';

interface CardTypesChartProps {
  shares: CardTypeShare[];
  totalCards: number;
}

export default function CardTypesChart({ shares, totalCards }: CardTypesChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // filter out zero share items
  const activeShares = shares.filter((s) => s.percentage > 0);

  // Accumulate percentages for SVG strokeDashoffset positioning
  let cumulativePercentage = 0;

  return (
    <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col justify-between h-[330px] select-none relative">
      <div>
        <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] uppercase">
          KARTA TURLARI BO'YICHA ULUSHI
        </span>
      </div>

      <div className="flex items-center justify-around gap-2 flex-1 mt-1">
        {/* SVG Donut Container */}
        <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90 overflow-visible" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f1f5f9" className="stroke-slate-100 dark:stroke-[#16294d]" strokeWidth="4" />
            
            {activeShares.map((item, idx) => {
              const dashArray = `${item.percentage} ${100 - item.percentage}`;
              const dashOffset = -cumulativePercentage;
              cumulativePercentage += item.percentage;
              const isHovered = hoveredIdx === idx;

              return (
                <circle
                  key={idx}
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="none"
                  stroke={item.color}
                  strokeWidth={isHovered ? '5.2' : '4.2'}
                  strokeDasharray={dashArray}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              );
            })}
          </svg>

          {/* Core Info cutout */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {hoveredIdx !== null ? (
              <>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold tracking-wider uppercase">
                  {activeShares[hoveredIdx].name}
                </span>
                <span className="text-[15px] font-bold text-slate-800 dark:text-white tracking-tight leading-none mt-1">
                  {activeShares[hoveredIdx].percentage}%
                </span>
                <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-medium font-mono mt-1">
                  {formatUz(Math.round(totalCards * (activeShares[hoveredIdx].percentage / 100)))} ta
                </span>
              </>
            ) : (
              <>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Barchasi</span>
                <span className="text-[14px] font-bold text-slate-800 dark:text-white tracking-tight select-none">
                  {formatUz(totalCards)}
                </span>
                <span className="text-[9px] text-slate-500 dark:text-slate-400">Jami karta</span>
              </>
            )}
          </div>
        </div>

        {/* Legend Right List */}
        <div className="flex flex-col gap-2 w-1/2 justify-center">
          {activeShares.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between text-xs p-1.5 rounded-md transition duration-200 cursor-pointer ${
                hoveredIdx === idx ? 'bg-slate-100 dark:bg-[#12244a]' : 'hover:bg-slate-50 dark:hover:bg-[#112142]'
              }`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full shrink-0 transition"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-semibold text-slate-700 dark:text-slate-200 text-[10px]">{item.name}</span>
              </div>
              <span className="font-mono font-bold text-slate-800 dark:text-white text-[10px]">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
