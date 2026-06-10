/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export function SkeletonPulse() {
  return (
    <div className="animate-pulse bg-slate-200 dark:bg-slate-800 rounded h-full w-full" />
  );
}

export function StatsCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#0c1a36] border border-slate-100 dark:border-[#1e2f50] rounded-xl p-4 shadow-sm h-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-100/30 dark:via-slate-800/20 to-transparent animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
      <div className="flex justify-between items-start">
        <div className="space-y-2 w-2/3">
          <div className="h-4 bg-slate-200 dark:bg-[#1a2e56] rounded w-3/4 animate-pulse" />
          <div className="h-8 bg-slate-300 dark:bg-[#203a6c] rounded w-full animate-pulse" />
        </div>
        <div className="h-10 w-10 rounded-lg bg-slate-200 dark:bg-[#1a2e56] animate-pulse" />
      </div>
      <div className="h-3 bg-slate-100 dark:bg-[#152749] rounded w-1/2 mt-4 animate-pulse" />
    </div>
  );
}

export function ChartSkeleton({ title }: { title: string; key?: React.Key | number }) {
  return (
    <div className="bg-white dark:bg-[#0c1a36] border border-slate-100 dark:border-[#1e2f50] rounded-xl p-5 shadow-sm min-h-[300px] flex flex-col justify-between">
      <div>
        <div className="h-5 bg-slate-200 dark:bg-[#1f335b] rounded w-[180px] mb-6 animate-pulse" />
      </div>
      <div className="flex-1 flex items-end gap-3 h-48 px-2">
        <div className="w-full bg-slate-100 dark:bg-[#132447] rounded-t-lg h-[40%] animate-pulse" />
        <div className="w-full bg-slate-100 dark:bg-[#132447] rounded-t-lg h-[75%] animate-pulse" />
        <div className="w-full bg-slate-100 dark:bg-[#132447] rounded-t-lg h-[90%] animate-pulse" />
        <div className="w-full bg-slate-100 dark:bg-[#132447] rounded-t-lg h-[50%] animate-pulse" />
        <div className="w-full bg-slate-100 dark:bg-[#132447] rounded-t-lg h-[65%] animate-pulse" />
      </div>
      <div className="flex justify-between mt-4">
        <div className="h-3 bg-slate-200 dark:bg-[#172c54] rounded w-10 animate-pulse" />
        <div className="h-3 bg-slate-200 dark:bg-[#172c54] rounded w-10 animate-pulse" />
        <div className="h-3 bg-slate-200 dark:bg-[#172c54] rounded w-10 animate-pulse" />
      </div>
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <div className="bg-white dark:bg-[#0c1a36] border border-slate-100 dark:border-[#1e2f50] rounded-xl p-5 shadow-sm space-y-6">
      <div className="h-6 bg-slate-200 dark:bg-[#1f335b] rounded w-1/2 animate-pulse mb-4" />
      {[...Array(7)].map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="h-3 bg-slate-200 dark:bg-[#152648] rounded w-1/3 animate-pulse" />
          <div className="h-9 bg-slate-100 dark:bg-[#112140] rounded w-full animate-pulse" />
        </div>
      ))}
      <div className="h-10 bg-slate-200 dark:bg-[#1f335b] rounded w-full animate-pulse mt-4" />
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="bg-white dark:bg-[#0c1a36] border border-slate-100 dark:border-[#1e2f50] rounded-xl p-5 shadow-sm overflow-hidden">
      <div className="h-6 bg-slate-200 dark:bg-[#1f335b] rounded w-[250px] mb-6 animate-pulse" />
      <div className="space-y-4">
        <div className="h-10 bg-slate-200 dark:bg-[#162a50] rounded-lg w-full animate-pulse" />
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-12 bg-slate-100 dark:bg-[#112242] rounded-lg w-full flex items-center justify-between px-4 animate-pulse">
            <div className="h-4 bg-slate-200 dark:bg-[#1d3159] rounded w-[8%] " />
            <div className="h-4 bg-slate-200 dark:bg-[#1d3159] rounded w-[20%] " />
            <div className="h-4 bg-slate-200 dark:bg-[#1d3159] rounded w-[15%] " />
            <div className="h-4 bg-slate-200 dark:bg-[#1d3159] rounded w-[15%] " />
            <div className="h-4 bg-slate-200 dark:bg-[#1d3159] rounded w-[15%] " />
          </div>
        ))}
      </div>
    </div>
  );
}
