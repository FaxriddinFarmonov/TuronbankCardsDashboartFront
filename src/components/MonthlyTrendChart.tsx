/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MonthlyTrend } from '../types';
import { formatUz } from './StatsGrid';

interface MonthlyTrendChartProps {
  data: MonthlyTrend[];
}

export default function MonthlyTrendChart({ data }: MonthlyTrendChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const width = 500;
  const height = 240;
  const paddingX = 40;
  const paddingY = 24;

  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const minVal = 0;
  const valRange = maxVal - minVal;

  const points = data.map((d, i) => {
    const x = paddingX + (i * (width - paddingX * 2)) / (data.length - 1);
    const y = height - paddingY - ((d.value - minVal) / valRange) * (height - paddingY * 2);
    return { x, y, label: d.month, value: d.value };
  });

  // SVG Line path string creator
  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  // Gradient path (includes bottom bounds)
  const gradPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`
    : '';

  // Y-axis grid lines mapping
  const gridLines = [0, 0.25, 0.5, 0.75, 1.0].map((ratio) => {
    const val = Math.round(minVal + valRange * ratio);
    const y = height - paddingY - ratio * (height - paddingY * 2);
    return { val, y };
  });

  return (
    <div className="bg-white dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1d3056] rounded-xl p-3.5 shadow-sm dark:shadow-md flex flex-col justify-between h-[330px] select-none relative">
      <div className="flex justify-between items-center mb-1">
        <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-[#8a9dbf] uppercase">
          O'YLIK YANGI KARTALAR DINAMIKASI
        </span>
        <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono font-semibold">{data.length > 0 && data[data.length - 1].value > 0 ? `${formatUz(data[data.length - 1].value)} ta` : ''}</span>
      </div>

      <div className="relative flex-1">
        <svg className="w-full h-full overflow-visible" viewBox={`0 ${height * 0.05} ${width} ${height * 0.95}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="glowGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {gridLines.map((line, idx) => (
            <g key={idx}>
              <line
                x1={paddingX}
                y1={line.y}
                x2={width - paddingX}
                y2={line.y}
                stroke="#e2e8f0"
                className="stroke-slate-100 dark:stroke-[#1c2d54]"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text
                x={paddingX - 8}
                y={line.y + 4}
                fill="currentColor"
                className="text-slate-400 dark:text-[#617a9e]"
                fontSize="10"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
                textAnchor="end"
              >
                {formatUz(line.val)}
              </text>
            </g>
          ))}

          {/* Connected Lines Fill Gradient */}
          {gradPath && <path d={gradPath} fill="url(#lineGrad)" className="transition-all duration-500" />}

          {/* Drawing Core Path */}
          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke="url(#glowGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-500"
            />
          )}

          {/* Hover effects or indicators */}
          {points.map((p, idx) => (
            <g
              key={idx}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Invisible large hover overlay target */}
              <circle cx={p.x} cy={p.y} r="18" fill="transparent" />

              {/* Glowing point marker */}
              <circle
                cx={p.x}
                cy={p.y}
                r={hoveredIndex === idx ? '6.5' : '4.5'}
                fill="currentColor"
                stroke={hoveredIndex === idx ? '#10b981' : '#3b82f6'}
                strokeWidth="2.5"
                className="text-white dark:text-[#0c1a36] transition-all duration-200"
              />

              {/* Month label along the X axis */}
              <text
                x={p.x}
                y={height - 8}
                fill="currentColor"
                className="text-slate-400 dark:text-[#8a9dbf]"
                fontSize="10"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                {p.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Dynamic Interactive HTML Tooltip inside parent element */}
        {hoveredIndex !== null && (
          <div
            className="absolute bg-white dark:bg-[#112347] border border-slate-200 dark:border-[#223d72] text-slate-700 dark:text-white rounded-lg p-2 text-[10px] shadow-lg pointer-events-none transition-all duration-100 z-10"
            style={{
              left: `${(points[hoveredIndex].x / width) * 100}%`,
              top: `${(points[hoveredIndex].y / height) * 100 - 24}%`,
              transform: 'translate(-50%, -100%)',
            }}
          >
            <div className="font-semibold text-slate-500 dark:text-[#8ca8dc]">{points[hoveredIndex].label} oyi</div>
            <div className="font-bold text-center text-emerald-600 dark:text-emerald-400 mt-0.5">
              {formatUz(points[hoveredIndex].value)} ta
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
