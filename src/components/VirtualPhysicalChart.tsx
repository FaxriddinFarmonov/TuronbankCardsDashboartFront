/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { VirtualVsPhysical } from '../types';
import { formatUz } from './StatsGrid';

interface VirtualPhysicalChartProps {
  data: VirtualVsPhysical[];
}

export default function VirtualPhysicalChart({ data }: VirtualPhysicalChartProps) {
  const [hoveredColumn, setHoveredColumn] = useState<string | null>(null);

  // Split calculations
  const phys = data.find((d) => d.type === 'FIZIK') || { active: 300000, inactive: 150000 };
  const virt = data.find((d) => d.type === 'VIRTUAL') || { active: 94000, inactive: 47000 };

  const physTotal = phys.active + phys.inactive;
  const virtTotal = virt.active + virt.inactive;

  // Let's compute a dynamic max limit based on filtered data so columns never look flat!
  const maxVal = Math.max(physTotal, virtTotal);
  let maxLimit = 600000;
  if (maxVal > 0) {
    if (maxVal < 1000) {
      maxLimit = Math.ceil(maxVal / 100) * 100;
    } else if (maxVal < 10000) {
      maxLimit = Math.ceil(maxVal / 1000) * 1000;
    } else if (maxVal < 50000) {
      maxLimit = Math.ceil(maxVal / 5000) * 5000;
    } else if (maxVal < 100000) {
      maxLimit = Math.ceil(maxVal / 10000) * 10000;
    } else {
      maxLimit = Math.ceil(maxVal / 50000) * 50000;
    }
  }
  if (maxLimit < 50) maxLimit = 100;

  // heights as percentage of scale
  const physActivePct = (phys.active / maxLimit) * 100;
  const physInactivePct = (phys.inactive / maxLimit) * 100;
  const virtActivePct = (virt.active / maxLimit) * 100;
  const virtInactivePct = (virt.inactive / maxLimit) * 100;

  // Generate Y axis ticks dynamically for clean reading
  const steps = 6;
  const tickValue = maxLimit / steps;
  const ticks = Array.from({ length: steps + 1 }, (_, i) => Math.round(maxLimit - i * tickValue));

  return (
    <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col justify-between h-[330px] select-none relative">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] uppercase">VIRTUAL vs FIZIK KARTA</span>
        {/* Legends */}
        <div className="flex gap-2 text-[9px]">
          <span className="flex items-center gap-1 text-slate-650 dark:text-slate-300">
            <span className="w-2 h-2 bg-emerald-500 rounded-sm" /> Aktiv
          </span>
          <span className="flex items-center gap-1 text-slate-650 dark:text-slate-300">
            <span className="w-2 h-2 bg-slate-450 bg-slate-400 dark:bg-slate-500 rounded-sm" /> Noaktiv
          </span>
        </div>
      </div>

      <div className="flex flex-1 items-center mt-2 gap-3 px-1">
        {/* Dynamic Y Axis indicators */}
        <div className="flex flex-col justify-between h-[215px] text-[8px] text-slate-400 dark:text-[#617a9e] text-right pr-0.5 font-mono w-10 shrink-0">
          {ticks.map((tick, idx) => (
            <span key={idx}>{formatUz(tick)}</span>
          ))}
        </div>

        {/* The active bar chart columns */}
        <div className="flex-1 flex justify-around items-end h-[215px] relative border-b border-slate-200 dark:border-[#203764] pb-0.5">
          {/* Vertical grid lines mapping background */}
          <div className="absolute inset-x-0 bottom-0 top-0 flex flex-col justify-between pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="border-b border-slate-100 dark:border-[#132446]/60 w-full h-0" />
            ))}
          </div>

          {/* Column 1: FIZIK */}
          <div
            className="w-16 h-full flex flex-col justify-end items-center relative group cursor-pointer z-10"
            onMouseEnter={() => setHoveredColumn('FIZIK')}
            onMouseLeave={() => setHoveredColumn(null)}
          >
            {/* INACTIVE segment top */}
            <div
              className="w-full bg-slate-400/80 dark:bg-slate-500/80 hover:opacity-100 rounded-t-sm transition-all duration-300 shadow-sm"
              style={{ height: `${physInactivePct}%` }}
            />
            {/* ACTIVE segment bottom */}
            <div
              className="w-full bg-emerald-500/80 hover:bg-emerald-550 transition-all duration-300 shadow-sm"
              style={{ height: `${physActivePct}%` }}
            />
            
            <span className="text-xs text-slate-500 dark:text-[#8a9dbf] mt-2 font-semibold absolute -bottom-6">FIZIK</span>

            {/* Float tooltip */}
            {hoveredColumn === 'FIZIK' && (
              <div className="absolute -top-20 bg-white dark:bg-[#12244a] border border-slate-200 dark:border-[#223e74] p-2 rounded-lg text-slate-700 dark:text-white text-[10px] z-20 shadow-xl pointer-events-none text-center">
                <div className="font-bold text-slate-800 dark:text-[#8ca8dc]">Fizik kartalar</div>
                <div className="flex gap-2 justify-between mt-1 border-t border-slate-100 dark:border-[#1a2d54] pt-1">
                  <span className="text-emerald-600 dark:text-emerald-400">Aktiv: {formatUz(phys.active)}</span>
                  <span className="text-slate-500 dark:text-slate-300">Noaktiv: {formatUz(phys.inactive)}</span>
                </div>
                <div className="font-bold text-sky-600 dark:text-sky-400 mt-1">Jami: {formatUz(physTotal)}</div>
              </div>
            )}
          </div>

          {/* Column 2: VIRTUAL */}
          <div
            className="w-16 h-full flex flex-col justify-end items-center relative group cursor-pointer z-10"
            onMouseEnter={() => setHoveredColumn('VIRTUAL')}
            onMouseLeave={() => setHoveredColumn(null)}
          >
            {/* INACTIVE segment top */}
            <div
              className="w-full bg-slate-400/80 dark:bg-slate-500/80 hover:opacity-100 rounded-t-sm transition-all duration-300 shadow-sm"
              style={{ height: `${virtInactivePct}%` }}
            />
            {/* ACTIVE segment bottom */}
            <div
              className="w-full bg-emerald-400/85 hover:opacity-100 transition-all duration-300 shadow-sm"
              style={{ height: `${virtActivePct}%` }}
            />

            <span className="text-xs text-slate-500 dark:text-[#8a9dbf] mt-2 font-semibold absolute -bottom-6">VIRTUAL</span>

            {/* Float tooltip */}
            {hoveredColumn === 'VIRTUAL' && (
              <div className="absolute -top-20 bg-white dark:bg-[#12244a] border border-slate-200 dark:border-[#223e74] p-2 rounded-lg text-slate-700 dark:text-white text-[10px] z-20 shadow-xl pointer-events-none text-center">
                <div className="font-bold text-slate-800 dark:text-[#8ca8dc]">Virtual kartalar</div>
                <div className="flex gap-2 justify-between mt-1 border-t border-slate-100 dark:border-[#1a2d54] pt-1">
                  <span className="text-emerald-600 dark:text-emerald-400">Aktiv: {formatUz(virt.active)}</span>
                  <span className="text-slate-500 dark:text-slate-300">Noaktiv: {formatUz(virt.inactive)}</span>
                </div>
                <div className="font-bold text-sky-600 dark:text-sky-400 mt-1">Jami: {formatUz(virtTotal)}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
