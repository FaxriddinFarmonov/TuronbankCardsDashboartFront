/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { DashboardFilters, DashboardData } from './types';
import { fetchDashboardData } from './data';
import SidebarFilters from './components/SidebarFilters';
import StatsGrid from './components/StatsGrid';
import ChartsGrid from './components/ChartsGrid';
import DataTable from './components/DataTable';
import BottomBreakdownGrid from './components/BottomBreakdownGrid';
import TuronBankLogo from './components/TuronBankLogo';
import {
  StatsCardSkeleton,
  ChartSkeleton,
  SidebarSkeleton,
  TableSkeleton,
} from './components/SkeletonLoader';
import { Landmark, Calendar, Moon, Sun, RefreshCw, Layers, AlertTriangle, X } from 'lucide-react';

const INITIAL_FILTERS: DashboardFilters = {
  startDate: '01.05.2026',
  endDate: '09.05.2026',
  branch: 'Barchasi',
  parentBranch: 'Barchasi',
  cardType: 'Barchasi',
  clientType: 'Barchasi',
  residency: 'Barchasi',
  currency: 'Barchasi',
  cardStatus: 'Barchasi',
};

export default function App() {
  const [filters, setFilters] = useState<DashboardFilters>(INITIAL_FILTERS);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    // Default to dark mode if not explicitly saved, completely ignoring system preferences
    return savedTheme !== 'light';
  });
  const [currentDateString, setCurrentDateString] = useState('');
  const [errorInfo, setErrorInfo] = useState<{ message: string } | null>(null);

  // Synchronize dark/light classes on documentElement and persist choice
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.style.backgroundColor = '#030b1e';
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      document.body.style.backgroundColor = '#f4f6fa';
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Real-time custom-formatted date loop
  useEffect(() => {
    const updateDate = () => {
      const now = new Date();
      const dd = String(now.getDate()).padStart(2, '0');
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const yyyy = now.getFullYear();
      setCurrentDateString(`${dd}.${mm}.${yyyy}`);
    };
    updateDate();
    const interval = setInterval(updateDate, 1000);
    return () => clearInterval(interval);
  }, []);

  // Load dataset dynamically
  const loadData = async (currentFilters: DashboardFilters, delay: number = 750) => {
    setIsLoading(true);
    setErrorInfo(null);
    try {
      const data = await fetchDashboardData(currentFilters, delay);
      setDashboardData(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Ma\'lumot yuklanmadi';
      setErrorInfo({ message });
      console.error('Xatolik ma\'lumot yuklashda:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData(filters);
  }, []);

  const handleFilterChange = (update: Partial<DashboardFilters>) => {
    const updated = { ...filters, ...update };
    setFilters(updated);
    loadData(updated, 650); // fast dynamic updates
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    loadData(INITIAL_FILTERS, 800);
  };

  const handleRefresh = () => {
    loadData(filters, 1000); // 1-second full delay with skeleton shimmer
  };

  // Get dynamic unique branches for selectors from API data, falling back to typical regions if loading
  const branchesList = dashboardData?.branchPerformance && dashboardData.branchPerformance.length > 0
    ? dashboardData.branchPerformance.map((b) => b.name)
    : [
        'Toshkent sh.',
        'Toshkent vil.',
        'Samarqand',
        'Andijon',
        'Farg\'ona',
        'Buxoro',
        'Qashqadaryo',
        'Navoiy',
        'Jizzax',
        'Xorazm',
        'Surxondaryo',
        'Sirdaryo',
      ];

  return (
    <div id="dashboard-wrapper" className={darkMode ? 'dark bg-[#030b1e] text-white' : 'light bg-[#f4f6fa] text-slate-800'}>
      <div className="min-h-screen font-sans flex flex-col transition-colors duration-300">
        
        {/* Top Header section */}
        <header className="px-5 py-4 border-b border-dashed border-slate-300/20 flex flex-col md:flex-row justify-between items-center gap-4 bg-transparent select-none">
          <div className="flex items-center justify-center md:justify-start">
            <TuronBankLogo className="h-12 w-auto" />
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-lg md:text-xl font-extrabold tracking-tight dark:text-white uppercase">
              KARTA MONITORING DASHBOARD
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              ABS ma'lumotlari bo'yicha kartalar monitoringining to'liq tahlili
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            {/* Calendar indicators */}
            <div className="flex items-center gap-2 bg-[#ffffff] dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1e2f50] py-1.5 px-3 rounded-lg text-xs shadow-sm">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <div className="text-left leading-none">
                <span className="text-[9px] text-[#8ea8dc] block uppercase font-bold leading-none">
                  Ma'lumot sanasi
                </span>
                <span className="font-bold text-[11px] leading-none text-slate-700 dark:text-slate-200">
                  {currentDateString || '09.05.2026'}
                </span>
              </div>
            </div>

            {/* Refresh Shimmer Button */}
            <button
              onClick={handleRefresh}
              title="Ma'lumotlarni qayta yuklash"
              disabled={isLoading}
              data-html2canvas-ignore="true"
              className="p-2.5 bg-[#ffffff] dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1e2f50] hover:border-sky-500 text-slate-600 dark:text-slate-300 hover:text-sky-500 rounded-lg cursor-pointer transition shadow hover:shadow-md"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-sky-500' : ''}`} />
            </button>

            {/* Dark/Light Selector */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? 'Light mode' : 'Dark mode'}
              data-html2canvas-ignore="true"
              className="p-2.5 bg-[#ffffff] dark:bg-[#0c1a36] border border-slate-200 dark:border-[#1e2f50] hover:border-amber-500 text-slate-600 dark:text-slate-300 hover:text-amber-500 rounded-lg cursor-pointer transition shadow hover:shadow-md"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>


          </div>
        </header>

        {/* Error Banner */}
        {errorInfo && !dashboardData && (
          <div className="px-5 pt-2">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 rounded-xl p-4 flex items-center gap-3 shadow-sm">
              <div className="p-2 bg-red-100 dark:bg-red-800/30 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-red-800 dark:text-red-300">
                  Ma'lumot yuklanmadi
                </p>
                <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">
                  {errorInfo.message}
                </p>
              </div>
              <button
                onClick={() => setErrorInfo(null)}
                className="p-1.5 hover:bg-red-100 dark:hover:bg-red-800/40 rounded-lg transition cursor-pointer text-red-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Outer Dashboard Area */}
        <main className="flex-1 p-5 flex flex-col lg:flex-row gap-4">
          
          {/* Left Sidebar area */}
          <div className="shrink-0 w-full lg:w-[280px]">
            {isLoading || !dashboardData ? (
              <SidebarSkeleton />
            ) : (
              <SidebarFilters
                filters={filters}
                onChange={handleFilterChange}
                onReset={handleResetFilters}
                isLoading={isLoading}
                branches={branchesList}
                activePercent={dashboardData?.stats.activeCardsPercent || 68.8}
                cardStatusStats={dashboardData?.cardStatusStats}
                residentStats={dashboardData?.residentStats}
                clientTypeStats={dashboardData?.clientTypeStats}
              />
            )}
          </div>

          {/* Right Data Grid Panel */}
          <div className="flex-1 flex flex-col gap-4 min-w-0">
            
            {/* Stat Cards - Top Level */}
            {isLoading || !dashboardData ? (
              <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-3">
                {[...Array(8)].map((_, i) => (
                  <StatsCardSkeleton key={i} />
                ))}
              </div>
            ) : (
              <StatsGrid stats={dashboardData.stats} />
            )}

            {/* Dynamic Interactive Charts Grid - Middle Level */}
            {isLoading || !dashboardData ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3.5">
                {[...Array(5)].map((_, i) => (
                  <ChartSkeleton key={i} title="Tahliliy diagramma" />
                ))}
              </div>
            ) : (
              <ChartsGrid data={dashboardData} />
            )}

            {/* Detailed Branch Performance Table - Middle Level */}
            {isLoading || !dashboardData ? (
              <TableSkeleton />
            ) : (
              <DataTable performanceData={dashboardData.branchPerformance} />
            )}

            {/* In-depth Breakdown analysis cards - Bottom Level */}
            {isLoading || !dashboardData ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
                {[...Array(5)].map((_, i) => (
                  <ChartSkeleton key={i} title="Breakdown panel" />
                ))}
              </div>
            ) : (
              <BottomBreakdownGrid data={dashboardData} />
            )}

          </div>
        </main>

        {/* Footer Notes section */}
        <footer className="px-5 py-4 border-t border-dashed border-slate-300/20 text-[10px] text-slate-500 dark:text-slate-400 font-medium select-none text-center">
          Izoh: Aktiv kartalar - oxirgi 30 kunda operatsiyasi bo'lgan kartalar | Dormant - 90 kundan ortiq operatsiyasi bo'lmagan kartalar | Balans UZS valyutasida, USD kurs bo'yicha konvertatsiya qilingan.
        </footer>

      </div>
    </div>
  );
}
