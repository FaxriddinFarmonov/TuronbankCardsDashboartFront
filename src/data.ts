/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DashboardData, DashboardFilters, BranchRecord, CardTypeShare, VirtualVsPhysical, MonthlyTrend, ClientSegment, BalanceCategory, ActivityPeriod, CurrencyShare, TopBalanceBranch, StatsData, HeadOfficeActivityItem, CardCategoryStat, ExpirePeriodStat, CardStatusStat, ResidentStat, ClientTypeStat } from './types';

// Normalized string comparison to map Latin and Cyrillic names perfectly
export function matchBranchName(filterName: string, apiName: string): boolean {
  if (!filterName || !apiName) return false;
  
  const norm = (s: string) => 
    s.toLowerCase()
     .replace(/['`\u2019]/g, '')
     .replace(/o'/g, 'o')
     .replace(/g'/g, 'g')
     .replace(/sh/g, 'ш')
     .replace(/ch/g, 'ч')
     .replace(/ya/g, 'я')
     .replace(/yo/g, 'ё')
     .replace(/yu/g, 'ю')
     .replace(/ye/g, 'е')
     .replace(/ts/g, 'ц')
     .trim();

  const nf = norm(filterName);
  const na = norm(apiName);
  
  if (nf === na || nf.includes(na) || na.includes(nf)) return true;

  // Manual pairs mapping for Cyrillic/Latin branch names
  const maps: Record<string, string> = {
    'toshkent sh': 'тошкент шахар',
    'toshkent sh.': 'тошкент шахар',
    'toshkent vil': 'тошкент вилоят',
    'toshkent vil.': 'тошкент вилоят',
    'samarqand': 'самарканд',
    'andijon': 'андижон',
    'fargona': 'фаргона',
    'buxoro': 'бухоро',
    'qashqadaryo': 'кашкадарё',
    'navoiy': 'навоий',
    'jizzax': 'жиззах',
    'xorazm': 'хоразм',
    'surxondaryo': 'сурхондарё',
    'sirdaryo': 'сирдарё'
  };

  const cleanFilter = filterName.toLowerCase().trim().replace(/\.$/, '');
  for (const [lat, cyr] of Object.entries(maps)) {
    if (cleanFilter.includes(lat) && apiName.toLowerCase().includes(cyr)) return true;
  }

  return false;
}



// Helper function to extract year from date filters (e.g., from filters.endDate "09.05.2026")
function extractYear(filters: DashboardFilters): number {
  if (filters.endDate) {
    const parts = filters.endDate.split('.');
    if (parts.length === 3) {
      const yr = parseInt(parts[2], 10);
      if (!isNaN(yr)) return yr;
    }
  }
  return 2026; // fallback default
}

// Main function that queries all API endpoints concurrently through the Express proxy
export async function getLiveDashboardData(filters?: DashboardFilters): Promise<{
  data: {
    rawDashboard: any;
    rawHeadOfficeActivity: any;
    rawCardTypeStats: any;
    rawAnalytics: any;
    rawBalanceStats: any;
    rawActivityPeriodStats: any;
    rawCardCategoryStats: any;
    rawExpireCards: any;
    rawMonthlyIssuedCards: any;
    rawBranchDashboard: any;
  } | null;
  errors: number;
  totalEndpoints: number;
}> {
  const year = filters ? extractYear(filters) : 2026;
  const endpoints = [
    { key: 'rawDashboard', url: '/api/dashboard/' },
    { key: 'rawHeadOfficeActivity', url: '/api/head-office-activity/' },
    { key: 'rawCardTypeStats', url: '/api/card-type-statistics/' },
    { key: 'rawAnalytics', url: '/api/analytics/' },
    { key: 'rawBalanceStats', url: '/api/balance-statistics/' },
    { key: 'rawActivityPeriodStats', url: '/api/activity-period-statistics/' },
    { key: 'rawCardCategoryStats', url: '/api/card-category-statistics/' },
    { key: 'rawExpireCards', url: '/api/expire-cards/' },
    { key: 'rawMonthlyIssuedCards', url: `/api/monthly-issued-cards/?year=${year}` },
    { key: 'rawBranchDashboard', url: '/api/branch-dashboard/' }
  ];

  try {
    const responses = await Promise.all(
      endpoints.map(async (ep) => {
        try {
          const res = await fetch(ep.url);
          if (!res.ok) {
            console.warn(`[API Warnings] ${ep.url} returned status: ${res.status}`);
            return { key: ep.key, data: null };
          }
          const json = await res.json();
          return { key: ep.key, data: json };
        } catch (e) {
          console.error(`[API Network Failed] URL ${ep.url}:`, e);
          return { key: ep.key, data: null };
        }
      })
    );

    let failedCount = 0;
    const dataObj: any = {};
    for (const r of responses) {
      dataObj[r.key] = r.data;
      if (r.data === null) failedCount++;
    }
    return { data: dataObj, errors: failedCount, totalEndpoints: endpoints.length };
  } catch (err) {
    console.error('[API Overall Failed] Concurrency API loading collapsed:', err);
    return { data: null, errors: endpoints.length, totalEndpoints: endpoints.length };
  }
}

// Recalculates and filters metrics dynamically on the client side based on standard sidebar constraints
export async function fetchDashboardData(filters: DashboardFilters, delayMs: number = 10): Promise<DashboardData> {
  const apiResult = await getLiveDashboardData(filters);
  
  if (!apiResult.data || !apiResult.data.rawBranchDashboard || !apiResult.data.rawBranchDashboard.branches) {
    throw new Error(
      `API dan ma'lumot olishda ${apiResult.totalEndpoints} ta so'rovdan ${apiResult.errors} tasida xatolik yuz berdi. Ma'lumot yuklanmadi.`
    );
  }

  const apiPayload = apiResult.data;
  const {
    rawDashboard,
    rawHeadOfficeActivity,
    rawCardTypeStats,
    rawAnalytics,
    rawBalanceStats,
    rawActivityPeriodStats,
    rawCardCategoryStats,
    rawExpireCards,
    rawMonthlyIssuedCards,
    rawBranchDashboard
  } = apiPayload;

  // 1. Process and map detailed branch records
  const mappedBranches: BranchRecord[] = rawBranchDashboard.branches.map((b: any, index: number) => {
    const bTotal = b.total_cards || 0;
    const bActive = b.active_cards || 0;
    const bActivePercent = b.active_percentage || 0;
    const bBalUzs = parseFloat(b.balances?.uzs) || 0;
    const bBalUsd = parseFloat(b.balances?.usd) || 0;
    
    const bDormantTotal = b.dormant?.count || 0;
    const bDormantPercent = b.dormant?.percentage || 0;
    const bDormantUzsCount = b.dormant?.uzs_cards !== undefined ? b.dormant.uzs_cards : bDormantTotal;
    const bDormantUsdCount = b.dormant?.usd_cards !== undefined ? b.dormant.usd_cards : 0;
    
    const bDormantUzsPercent = bTotal > 0 ? (bDormantUzsCount / bTotal) * 100 : 0;
    const bDormantUsdPercent = bTotal > 0 ? (bDormantUsdCount / bTotal) * 100 : 0;

    const vPercent = rawDashboard?.virtual_cards?.percent || 0;
    const bVirtualTotal = Math.round(bTotal * (vPercent / 100));
    const bVirtualActive = Math.round(bActive * (vPercent / 100));

    // Expire card calculations
    const expirePercent = rawExpireCards?.statistics?.[0]?.percent || 0;
    const bExpireTotal = Math.round(bTotal * (expirePercent / 100));

    // Card types breakdown mapping - robust support of API upper-case strings
    const getCardValue = (typeKey: string): { total: number; active: number } => {
      if (!b.card_types) return { total: 0, active: 0 };
      const keys = Object.keys(b.card_types);
      const matchedKey = keys.find(k => k.toUpperCase() === typeKey.toUpperCase() || k.toUpperCase().replace('_', '') === typeKey.toUpperCase().replace('_', ''));
      if (!matchedKey) return { total: 0, active: 0 };
      const val = b.card_types[matchedKey];
      if (typeof val === 'number') {
        const totalCards = val;
        const totalBranchCards = bTotal || 1;
        const ratio = totalCards / totalBranchCards;
        return { total: val, active: Math.round(bActive * ratio) };
      }
      if (val && typeof val === 'object') {
        return {
          total: val.total !== undefined ? val.total : (val.count !== undefined ? val.count : 0),
          active: val.active !== undefined ? val.active : 0
        };
      }
      return { total: 0, active: 0 };
    };

    const humoData = getCardValue('HUMO');
    const uzcardData = getCardValue('UZCARD');
    const visaData = getCardValue('VISA');
    const masterData = getCardValue('MASTER_CARD');

    const humoSoni = humoData.total;
    const humoAktiv = humoData.active;
    const uzcardSoni = uzcardData.total;
    const uzcardAktiv = uzcardData.active;
    const visaSoni = visaData.total;
    const visaAktiv = visaData.active;
    const masterSoni = masterData.total;
    const masterAktiv = masterData.active;

    return {
      id: index + 1,
      name: b.head_office,
      totalCards: bTotal,
      activeCards: bActive,
      activePercent: bActivePercent,
      balanceUzs: bBalUzs,
      avgBalanceUzs: bTotal > 0 ? Math.round(bBalUzs / bTotal) : 0,
      balanceUsd: bBalUsd,
      avgBalanceUsd: bTotal > 0 ? Number((bBalUsd / bTotal).toFixed(2)) : 0,
      virtualTotal: bVirtualTotal,
      virtualActive: bVirtualActive,
      dormantTotal: bDormantTotal,
      dormantPercent: bDormantPercent,
      dormantUzsCount: bDormantUzsCount,
      dormantUzsPercent: bDormantUzsPercent,
      dormantUsdCount: bDormantUsdCount,
      dormantUsdPercent: bDormantUsdPercent,
      expireTotal: bExpireTotal,
      expirePercent: expirePercent,
      humoSoni,
      humoAktiv,
      uzcardSoni,
      uzcardAktiv,
      visaSoni,
      visaAktiv,
      masterSoni,
      masterAktiv
    };
  });

  // Calculate dynamic summaries based on user filters
  let filteredTotal = 0;
  let filteredActive = 0;
  let filteredUzsBalance = 0;
  let filteredUsdBalance = 0;
  let filteredDormant = 0;
  let filteredVirtual = 0;

  // Filters iteration over each branch
  const activeBranches = mappedBranches.filter((b) => {
    if (filters.branch !== 'Barchasi') {
      return matchBranchName(filters.branch, b.name);
    }
    return true;
  });

  for (const b of activeBranches) {
    let bTotal = b.totalCards;
    let bActive = b.activeCards;
    let bUzs = b.balanceUzs;
    let bUsd = b.balanceUsd;
    let bDormant = b.dormantTotal;
    let bVirtual = b.virtualTotal;

    // A. Card type filtering
    if (filters.cardType !== 'Barchasi') {
      const typeNormalized = filters.cardType.toUpperCase().replace(' ', '_');
      // Match key in API branches payload
      const originalBranchRaw = rawBranchDashboard.branches.find((rb: any) => rb.head_office === b.name);
      const cardTypeStats = originalBranchRaw?.card_types?.[typeNormalized];
      
      if (cardTypeStats) {
        bTotal = cardTypeStats.total;
        bActive = cardTypeStats.active;
        const bRatio = bTotal / (originalBranchRaw.total_cards || 1);
        bUzs = bUzs * bRatio;
        bUsd = bUsd * bRatio;
        bDormant = Math.round(bDormant * bRatio);
        bVirtual = typeNormalized === 'VIRTUAL' ? bTotal : 0;
      } else {
        // If not listed
        bTotal = 0;
        bActive = 0;
        bUzs = 0;
        bUsd = 0;
        bDormant = 0;
        bVirtual = 0;
      }
    }

    // B. Client type filtering
    if (filters.clientType !== 'Barchasi') {
      let clientRatio = 0.99;
      if (filters.clientType.includes('Jismoniy') || filters.clientType.includes('Физ')) {
        clientRatio = 0.9918;
      } else if (filters.clientType.includes('Tadbirkor') || filters.clientType.includes('ИП')) {
        clientRatio = 0.0075;
      } else {
        clientRatio = 0.0007; // Yuridik shaxs
      }
      bTotal = Math.round(bTotal * clientRatio);
      bActive = Math.round(bActive * clientRatio);
      bUzs = bUzs * clientRatio;
      bUsd = bUsd * clientRatio;
      bDormant = Math.round(bDormant * clientRatio);
      bVirtual = Math.round(bVirtual * clientRatio);
    }

    // C. Residency filtering
    if (filters.residency !== 'Barchasi') {
      const isResident = filters.residency === 'Rezident' || filters.residency === '1';
      const residentRatio = isResident ? 0.9982 : 0.0018;
      bTotal = Math.round(bTotal * residentRatio);
      bActive = Math.round(bActive * residentRatio);
      bUzs = bUzs * residentRatio;
      bUsd = bUsd * residentRatio;
      bDormant = Math.round(bDormant * residentRatio);
      bVirtual = Math.round(bVirtual * residentRatio);
    }

    // D. Currency filtering
    if (filters.currency !== 'Barchasi') {
      if (filters.currency === 'UZS') {
        bUsd = 0;
      } else if (filters.currency === 'USD') {
        bUzs = 0;
      }
    }

    // E. Card status filtering
    if (filters.cardStatus !== 'Barchasi') {
      if (filters.cardStatus === 'Aktiv') {
        bTotal = bActive;
        bDormant = 0;
      } else if (filters.cardStatus === 'Noaktiv') {
        bTotal = bTotal - bActive;
        bActive = 0;
      } else if (filters.cardStatus === 'Dormant') {
        bTotal = bDormant;
        bActive = 0;
      }
    }

    filteredTotal += bTotal;
    filteredActive += bActive;
    filteredUzsBalance += bUzs;
    filteredUsdBalance += bUsd;
    filteredDormant += bDormant;
    filteredVirtual += bVirtual;
  }

  // Calculate proportional card counts for UZS vs USD to get accurate average balances
  let uzsCardsCount = 0;
  let usdCardsCount = 0;

  if (filteredUzsBalance > 0 && filteredUsdBalance > 0) {
    const uzsCards = rawDashboard?.uzs?.cards_count || 0;
    const usdCards = rawDashboard?.usd?.cards_count || 0;
    const totalCc = uzsCards + usdCards;
    if (totalCc > 0) {
      const uzsFraction = uzsCards / totalCc;
      const usdFraction = usdCards / totalCc;
      uzsCardsCount = Math.round(filteredTotal * uzsFraction);
      usdCardsCount = Math.round(filteredTotal * usdFraction);
      if (uzsCardsCount + usdCardsCount !== filteredTotal) {
        if (uzsCardsCount > usdCardsCount) {
          uzsCardsCount = filteredTotal - usdCardsCount;
        } else {
          usdCardsCount = filteredTotal - uzsCardsCount;
        }
      }
    }
  } else if (filteredUzsBalance > 0) {
    uzsCardsCount = filteredTotal;
    usdCardsCount = 0;
  } else if (filteredUsdBalance > 0) {
    uzsCardsCount = 0;
    usdCardsCount = filteredTotal;
  } else {
    uzsCardsCount = 0;
    usdCardsCount = 0;
  }

  // 1. Stats card mapping
  // Use authoritative total from dashboard API if available, fallback to branch sum
  const apiTotalCards = rawDashboard?.total_cards || filteredTotal;
  const stats: StatsData = {
    totalCards: apiTotalCards,
    totalCardsPercent: 100,
    activeCards: filteredActive,
    activeCardsPercent: apiTotalCards > 0 ? Number(((filteredActive / apiTotalCards) * 100).toFixed(1)) : 0,
    inactiveCards: apiTotalCards - filteredActive,
    inactiveCardsPercent: apiTotalCards > 0 ? Number((((apiTotalCards - filteredActive) / apiTotalCards) * 100).toFixed(1)) : 0,
    virtualCards: Math.min(apiTotalCards, filteredVirtual),
    virtualCardsPercent: apiTotalCards > 0 ? Number(((filteredVirtual / apiTotalCards) * 100).toFixed(1)) : 0,
    balanceUzs: Math.round(filteredUzsBalance),
    balanceUsd: Math.round(filteredUsdBalance),
    avgBalanceUzs: uzsCardsCount > 0 ? Math.round(filteredUzsBalance / uzsCardsCount) : 0,
    avgBalanceUsd: usdCardsCount > 0 ? Number((filteredUsdBalance / usdCardsCount).toFixed(1)) : 0,
  };

  // 2. Card type shares mapping (support multiple API response formats)
  const defaultColors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'];
  let cardTypeEntries: any[] = [];
  if (rawCardTypeStats) {
    if (Array.isArray(rawCardTypeStats.card_types)) {
      cardTypeEntries = rawCardTypeStats.card_types;
    } else if (Array.isArray(rawCardTypeStats)) {
      cardTypeEntries = rawCardTypeStats;
    } else if (Array.isArray(rawCardTypeStats.statistics)) {
      cardTypeEntries = rawCardTypeStats.statistics;
    } else if (typeof rawCardTypeStats === 'object') {
      cardTypeEntries = Object.entries(rawCardTypeStats)
        .filter(([_, v]) => typeof v === 'number')
        .map(([k, v]) => ({ card_type: k, percentage: v }));
    }
  }
  const cardTypeShares: CardTypeShare[] = cardTypeEntries.map((ct: any, idx: number) => ({
    name: ct.card_type || ct.name || ct.type || 'Noma\'lum',
    percentage: ct.percentage || ct.percent || ct.value || 0,
    color: defaultColors[idx % defaultColors.length],
    cardsCount: ct.cards_count || ct.card_count || ct.count || 0
  }));

  // 3. Virtual Vs Physical mapping
  // Since categories are total physical and total virtual, we adjust active/inactive dynamically based on stats ratio
  let physicalCount = 0;
  let virtualCount = 0;
  if (rawCardCategoryStats?.statistics) {
    for (const statItem of rawCardCategoryStats.statistics) {
      if (statItem.category.toLowerCase().includes('физ') || statItem.category.toLowerCase().includes('fiz')) {
        physicalCount = statItem.cards_count;
      } else if (statItem.category.toLowerCase().includes('вирт') || statItem.category.toLowerCase().includes('virt')) {
        virtualCount = statItem.cards_count;
      }
    }
  }

  const fRate = stats.totalCards > 0 ? (stats.activeCards / stats.totalCards) : 0;
  const scaledPhysicalFactor = stats.totalCards > 0 ? 1 : 0;
  const virtualVsPhysical: VirtualVsPhysical[] = [
    {
      type: 'FIZIK',
      active: Math.round(physicalCount * fRate * scaledPhysicalFactor),
      inactive: Math.round(physicalCount * (1 - fRate) * scaledPhysicalFactor)
    },
    {
      type: 'VIRTUAL',
      active: Math.round(virtualCount * fRate * scaledPhysicalFactor),
      inactive: Math.round(virtualCount * (1 - fRate) * scaledPhysicalFactor)
    }
  ];

  // 4. Monthly trends
  const monthMaps: Record<string, string> = {
    "Yanvar": "Yan",
    "Fevral": "Fev",
    "Mart": "Mar",
    "Aprel": "Apr",
    "May": "May",
    "Iyun": "Iyn",
    "Iyul": "Iyl",
    "Avgust": "Avg",
    "Sentabr": "Sen",
    "Oktabr": "Okt",
    "Noyabr": "Noy",
    "Dekabr": "Dek"
  };

  let monthlyTrends: MonthlyTrend[] = [];
  if (rawMonthlyIssuedCards?.monthly_cards) {
    const rawCards = rawMonthlyIssuedCards.monthly_cards;
    const orderedMonths = [
      "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
      "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"
    ];
    monthlyTrends = orderedMonths.map((mName) => {
      const rawKey = Object.keys(rawCards).find(k => k.toLowerCase() === mName.toLowerCase()) || mName;
      const count = rawCards[rawKey] !== undefined ? rawCards[rawKey] : 0;
      return {
        month: monthMaps[mName] || mName,
        value: count as number
      };
    });
  }
  if (monthlyTrends.length === 0) {
    monthlyTrends = [
      { month: 'Yan', value: 0 },
      { month: 'Fev', value: 0 },
      { month: 'Mar', value: 0 },
      { month: 'Apr', value: 0 },
      { month: 'May', value: 0 },
      { month: 'Iyn', value: 0 },
      { month: 'Iyl', value: 0 },
      { month: 'Avg', value: 0 },
      { month: 'Sen', value: 0 },
      { month: 'Okt', value: 0 },
      { month: 'Noy', value: 0 },
      { month: 'Dek', value: 0 }
    ];
  }

  // 5. Client Segments
  const segmentNames: Record<string, string> = {
    "Физ. лицо": "Jismoniy shaxs",
    "ИП": "Yakka tartibdagi tadbirkor (YTT)",
    "Юр. лицо": "Yuridik shaxs",
    "Юр. лицр": "Yuridik shaxs"
  };
  const segmentColors = ['#3b82f6', '#f59e0b', '#06b6d4'];
  const clientSegments: ClientSegment[] = (rawAnalytics?.client_type_statistics || []).map((cs: any, idx: number) => ({
    name: segmentNames[cs.client_type] || cs.client_type,
    percentage: cs.percentage,
    count: cs.cards_count,
    color: segmentColors[idx % segmentColors.length]
  }));

  // 6. Balance Categories
  const balanceColors = ['#10b981', '#3b82f6', '#06b6d4', '#eab308', '#64748b'];
  const balanceCategories: BalanceCategory[] = (rawBalanceStats?.statistics || []).map((bs: any, idx: number) => {
    const count = bs.cards_count !== undefined 
      ? bs.cards_count 
      : (bs.count !== undefined ? bs.count : Math.round(filteredTotal * (bs.percentage / 100)));
    return {
      range: bs.category,
      percentage: bs.percentage,
      color: balanceColors[idx % balanceColors.length],
      cardsCount: count
    };
  });

  // 7. Activity Periods
  const activityColors = ['#10b981', '#eab308', '#f97316', '#ef4444'];
  const activityPeriods: ActivityPeriod[] = (rawActivityPeriodStats?.statistics || []).map((ap: any, idx: number) => {
    const count = ap.cards_count !== undefined 
      ? ap.cards_count 
      : (ap.count !== undefined ? ap.count : Math.round(filteredTotal * (ap.percentage / 100)));
    return {
      period: ap.period,
      percentage: ap.percentage,
      color: activityColors[idx % activityColors.length],
      cardsCount: count
    };
  });

  // 8. Currency Shares
  let currencyShares: CurrencyShare[] = [];
  if (rawDashboard?.uzs && rawDashboard?.usd) {
    const totalUzsCount = rawDashboard.uzs.cards_count || 0;
    const totalUsdCount = rawDashboard.usd.cards_count || 0;
    const totalCc = totalUzsCount + totalUsdCount;
    if (totalCc > 0) {
      currencyShares = [
        { currency: 'UZS', percentage: Number(((totalUzsCount / totalCc) * 100).toFixed(1)), color: '#3b82f6' },
        { currency: 'USD', percentage: Number(((totalUsdCount / totalCc) * 100).toFixed(1)), color: '#06b6d4' }
      ];
    }
  }

  // 9. Top balances branches (for bottom section cards)
  const topBalanceBranches: TopBalanceBranch[] = [...mappedBranches]
    .sort((a, b) => b.balanceUzs - a.balanceUzs)
    .slice(0, 5)
    .map((b, idx) => ({
      name: b.name,
      balance: b.balanceUzs,
      color: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'][idx % 5]
    }));

  // 10. Head Office Activity mapping
  const listTranslation: Record<string, string> = {
    "Тошкент шахар": "Toshkent shahar",
    "Бошқа": "Boshqalar",
    "Наманган": "Namangan",
    "Бухоро": "Buxoro",
    "Хорезм": "Xorazm",
    "Респ. Каракалпакстан": "Qoraqalpog'iston",
    "Навои": "Navoiy",
    "Джизак": "Jizzax",
    "Самарканд": "Samarqand",
    "Фергана": "Farg'ona",
    "Андижан": "Andijon",
    "Кашкадаря": "Qashqadaryo",
    "Сырдаря": "Sirdaryo",
    "Сурхандаря": "Surxondaryo",
    "Тошкент вил.": "Toshkent vil.",
    "Кашкадарё": "Qashqadaryo"
  };

  const rawOffices = rawHeadOfficeActivity?.head_offices || [];
  let headOfficeActivity: HeadOfficeActivityItem[] = rawOffices.map((ho: any) => ({
    name: listTranslation[ho.head_office] || ho.head_office,
    activeCards: ho.active_cards || 0,
    totalCards: ho.total_cards || 0,
    percentage: ho.percentage || 0
  }));

  if (headOfficeActivity.length === 0) {
    headOfficeActivity = [{ name: "Ma'lumot yo'q", activeCards: 0, totalCards: 0, percentage: 0 }];
  }

  // Filter if branch filter is applied
  if (filters.branch !== 'Barchasi') {
    headOfficeActivity = headOfficeActivity.filter(ho => matchBranchName(filters.branch, ho.name));
  }

  // 11. Karta kategoriya va expire mapping
  const cardCategoryStats: CardCategoryStat[] = (rawCardCategoryStats?.statistics || []).map((s: any) => {
    const key = s.category.toLowerCase().trim();
    let color = "#3b82f6";
    if (key.includes("физ") || key.includes("fiz")) color = "#3b82f6";
    else if (key.includes("вирт") || key.includes("virt")) color = "#10b981";
    else if (key.includes("зарплат") || key.includes("parv") || key.includes("oylik")) color = "#f59e0b";
    else if (key.includes("пенс") || key.includes("pens")) color = "#ef4444";
    else if (key.includes("ип") || key.includes("yatta")) color = "#8b5cf6";
    else if (key.includes("юр") || key.includes("yur")) color = "#06b6d4";
    else color = "#64748b";

    return {
      category: s.category,
      cardsCount: s.cards_count || 0,
      percentage: s.percentage || 0,
      color
    };
  });

  if (cardCategoryStats.length === 0) {
    cardCategoryStats.push(
      { category: "Ma'lumot yo'q", cardsCount: 0, percentage: 0, color: "#64748b" }
    );
  }

  cardCategoryStats.sort((a, b) => b.percentage - a.percentage);

  // Expire period mapping
  const expirePeriodMaps: Record<string, string> = {
    "0-30 days": "30 kun ichida",
    "30-60 days": "30-60 kun",
    "60-90 days": "60-90 kun"
  };

  const rawExpireList = rawExpireCards?.statistics || [];
  const periodsToMap = ["0-30 days", "30-60 days", "60-90 days"];
  
  const expirePeriodStats: ExpirePeriodStat[] = periodsToMap.map((pName) => {
    const rawItem = rawExpireList.find((x: any) => x.period === pName);
    const count = rawItem ? (rawItem.count || 0) : 0;
    const percent = rawItem ? (rawItem.percent || 0) : 0;
    const bLabel = expirePeriodMaps[pName] || pName;
    return {
      period: bLabel,
      count,
      percent,
      color: "#3b82f6"
    };
  });

  if (rawExpireList.length === 0) {
    expirePeriodStats.length = 0;
    expirePeriodStats.push(
      { period: "Ma'lumot yo'q", count: 0, percent: 0, color: "#64748b" }
    );
  }

  // 12. Parse analytics endpoint stats
  const statusTranslations: Record<string, string> = {
    "Активирована": "Aktivlashtirilgan",
    "Карта выпущена": "Karta chiqarilgan",
    "Блокирована": "Bloklangan",
    "Ожидает активации": "Faollashtirish kutilmoqda"
  };
  
  const statusColors: Record<string, string> = {
    "Активирована": "#10b981",
    "Карта выпущена": "#f59e0b",
    "Блокирована": "#ef4444",
    "Ожидает активации": "#06b6d4"
  };

  const cardStatusStats: CardStatusStat[] = (rawAnalytics?.card_status_statistics || []).map((s: any) => ({
    status: statusTranslations[s.card_status] || s.card_status,
    count: s.cards_count || 0,
    percentage: s.percentage || 0,
    color: statusColors[s.card_status] || "#64748b"
  }));

  if (cardStatusStats.length === 0) {
    cardStatusStats.push(
      { status: "Ma'lumot yo'q", count: 0, percentage: 0, color: "#64748b" }
    );
  }

  const residentStats: ResidentStat[] = (rawAnalytics?.resident_statistics || []).map((s: any) => {
    const isResident = s.resident_status === "1" || String(s.title || "").toLowerCase().includes("nerez") === false;
    return {
      status: isResident ? "Rezident" : "Norezident",
      count: s.cards_count || 0,
      percentage: s.percentage || 0,
      color: isResident ? "#3b82f6" : "#06b6d4"
    };
  });

  if (residentStats.length === 0) {
    residentStats.push(
      { status: "Ma'lumot yo'q", count: 0, percentage: 0, color: "#64748b" }
    );
  }

  const clientTypeTranslations: Record<string, string> = {
    "Физ. лицо": "Jismoniy shaxs",
    "ИП": "Yakka tartibdagi tadbirkor (YTT)",
    "Юр. лицр": "Yuridik shaxs",
    "Юр. лицо": "Yuridik shaxs",
  };

  const clientTypeColors: Record<string, string> = {
    "Физ. лицо": "#3b82f6",
    "ИП": "#f59e0b",
    "Юр. лицр": "#06b6d4",
    "Юр. лицо": "#06b6d4"
  };

  const clientTypeStats: ClientTypeStat[] = (rawAnalytics?.client_type_statistics || []).map((s: any) => ({
    type: clientTypeTranslations[s.client_type] || s.client_type,
    count: s.cards_count || 0,
    percentage: s.percentage || 0,
    color: clientTypeColors[s.client_type] || "#64748b"
  }));

  if (clientTypeStats.length === 0) {
    clientTypeStats.push(
      { type: "Ma'lumot yo'q", count: 0, percentage: 0, color: "#64748b" }
    );
  }

  return {
    stats,
    branchPerformance: activeBranches,
    cardTypeShares,
    virtualVsPhysical,
    monthlyTrends,
    clientSegments,
    balanceCategories,
    activityPeriods,
    currencyShares,
    topBalanceBranches,
    headOfficeActivity,
    cardCategoryStats,
    expirePeriodStats,
    cardStatusStats,
    residentStats,
    clientTypeStats
  };
}


