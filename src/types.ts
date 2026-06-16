/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DashboardFilters {
  startDate: string;
  endDate: string;
  branch: string;
  parentBranch: string;
  cardType: string;
  clientType: string;
  residency: string;
  currency: string;
  cardStatus: string;
}

export interface StatsData {
  totalCards: number;
  totalCardsPercent: number;
  activeCards: number;
  activeCardsPercent: number;
  inactiveCards: number;
  inactiveCardsPercent: number;
  virtualCards: number;
  virtualCardsPercent: number;
  balanceUzs: number;
  balanceUsd: number;
  avgBalanceUzs: number;
  avgBalanceUsd: number;
}

export interface BranchRecord {
  id: number;
  name: string;
  totalCards: number;
  activeCards: number;
  activePercent: number;
  balanceUzs: number;
  avgBalanceUzs: number;
  balanceUsd: number;
  avgBalanceUsd: number;
  virtualTotal: number;
  virtualActive: number;
  dormantTotal: number;
  dormantPercent: number;
  dormantUzsCount: number;
  dormantUzsPercent: number;
  dormantUsdCount: number;
  dormantUsdPercent: number;
  expireTotal: number;
  expirePercent: number;
  
  // Card types breakdown
  humoSoni: number;
  humoAktiv: number;
  uzcardSoni: number;
  uzcardAktiv: number;
  visaSoni: number;
  visaAktiv: number;
  masterSoni: number;
  masterAktiv: number;
}

export interface CardTypeShare {
  name: string;
  percentage: number;
  color: string;
  cardsCount: number;
}

export interface VirtualVsPhysical {
  type: 'FIZIK' | 'VIRTUAL';
  active: number;
  inactive: number;
}

export interface MonthlyTrend {
  month: string;
  value: number;
}

export interface ClientSegment {
  name: string;
  percentage: number;
  count: number;
  color: string;
}

export interface BalanceCategory {
  range: string;
  percentage: number;
  color: string;
  cardsCount: number;
}

export interface ActivityPeriod {
  period: string;
  percentage: number;
  color: string;
  cardsCount: number;
}

export interface CurrencyShare {
  currency: string;
  percentage: number;
  color: string;
}

export interface TopBalanceBranch {
  name: string;
  balance: number;
  color: string;
}

export interface HeadOfficeActivityItem {
  name: string;
  activeCards: number;
  totalCards: number;
  percentage: number;
}

export interface CardStatusStat {
  status: string;
  count: number;
  percentage: number;
  color: string;
}

export interface ResidentStat {
  status: string;
  count: number;
  percentage: number;
  color: string;
}

export interface ClientTypeStat {
  type: string;
  count: number;
  percentage: number;
  color: string;
}

export interface CardCategoryStat {
  category: string;
  cardsCount: number;
  percentage: number;
  color: string;
}

export interface ExpirePeriodStat {
  period: string;
  count: number;
  percent: number;
  color: string;
}

export interface DashboardData {
  stats: StatsData;
  branchPerformance: BranchRecord[];
  cardTypeShares: CardTypeShare[];
  virtualVsPhysical: VirtualVsPhysical[];
  monthlyTrends: MonthlyTrend[];
  clientSegments: ClientSegment[];
  balanceCategories: BalanceCategory[];
  activityPeriods: ActivityPeriod[];
  currencyShares: CurrencyShare[];
  topBalanceBranches: TopBalanceBranch[];
  headOfficeActivity: HeadOfficeActivityItem[];
  cardCategoryStats: CardCategoryStat[];
  expirePeriodStats: ExpirePeriodStat[];
  cardStatusStats: CardStatusStat[];
  residentStats: ResidentStat[];
  clientTypeStats: ClientTypeStat[];
}
