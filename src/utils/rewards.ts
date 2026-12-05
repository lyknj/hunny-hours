import {
  COINS_PER_FOCUS_MINUTE,
  DAILY_GOAL_BONUS,
  DAILY_GOAL_MINUTES,
} from '../config/personalization';
import type { DayStudyRecord, EconomyState, StudyStats } from '../types/game';
import { todayKey, yesterdayKey } from './dates';

export interface FocusRewardResult {
  economy: EconomyState;
  stats: StudyStats;
  coinsEarned: number;
  dailyBonusEarned: number;
  alreadyRewarded: boolean;
}

export function applyFocusCompletion(params: {
  sessionId: string;
  focusMinutes: number;
  economy: EconomyState;
  stats: StudyStats;
  now?: number;
}): FocusRewardResult {
  const now = params.now ?? Date.now();
  const date = todayKey(now);

  if (params.economy.rewardedSessionIds.includes(params.sessionId)) {
    return {
      economy: params.economy,
      stats: params.stats,
      coinsEarned: 0,
      dailyBonusEarned: 0,
      alreadyRewarded: true,
    };
  }

  const coinsEarned = params.focusMinutes * COINS_PER_FOCUS_MINUTE;
  let dailyBonusEarned = 0;

  const history = upsertDay(params.stats.history, date, params.focusMinutes);
  const todayRecord = history.find((h) => h.date === date)!;
  const prevToday = params.stats.history.find((h) => h.date === date);
  const crossedDailyGoal =
    (prevToday?.focusMinutes ?? 0) < DAILY_GOAL_MINUTES &&
    todayRecord.focusMinutes >= DAILY_GOAL_MINUTES;

  const alreadyGotDaily = params.economy.lastDailyBonusDate === date;
  if (crossedDailyGoal && !alreadyGotDaily) {
    dailyBonusEarned = DAILY_GOAL_BONUS;
  }

  const completedFocusCount = params.stats.completedFocusCount + 1;
  const { currentStreak, bestStreak } = computeStreak(
    history,
    params.stats.bestStreak,
    now,
  );

  const economy: EconomyState = {
    coins: params.economy.coins + coinsEarned + dailyBonusEarned,
    lastDailyBonusDate: dailyBonusEarned
      ? date
      : params.economy.lastDailyBonusDate,
    rewardedSessionIds: [
      ...params.economy.rewardedSessionIds.slice(-200),
      params.sessionId,
    ],
  };

  const stats: StudyStats = {
    totalFocusMinutes: params.stats.totalFocusMinutes + params.focusMinutes,
    totalSessions: params.stats.totalSessions + 1,
    currentStreak,
    bestStreak,
    history: history.slice(-60),
    completedFocusCount,
  };

  return {
    economy,
    stats,
    coinsEarned,
    dailyBonusEarned,
    alreadyRewarded: false,
  };
}

function upsertDay(
  history: DayStudyRecord[],
  date: string,
  focusMinutes: number,
): DayStudyRecord[] {
  const existing = history.find((h) => h.date === date);
  if (!existing) {
    return [
      ...history,
      { date, focusMinutes, sessionsCompleted: 1 },
    ];
  }
  return history.map((h) =>
    h.date === date
      ? {
          ...h,
          focusMinutes: h.focusMinutes + focusMinutes,
          sessionsCompleted: h.sessionsCompleted + 1,
        }
      : h,
  );
}

export function computeStreak(
  history: DayStudyRecord[],
  previousBest: number,
  now = Date.now(),
): { currentStreak: number; bestStreak: number } {
  const byDate = new Map(history.map((h) => [h.date, h]));
  const today = todayKey(now);
  const yesterday = yesterdayKey(now);

  let currentStreak = 0;
  let cursor = byDate.has(today)
    ? today
    : byDate.has(yesterday)
      ? yesterday
      : null;

  if (cursor) {
    while (cursor && byDate.has(cursor)) {
      const rec = byDate.get(cursor)!;
      if (rec.focusMinutes <= 0 && rec.sessionsCompleted <= 0) break;
      currentStreak += 1;
      const d = new Date(cursor + 'T12:00:00');
      d.setDate(d.getDate() - 1);
      cursor = todayKey(d.getTime());
    }
  }

  return {
    currentStreak,
    bestStreak: Math.max(previousBest, currentStreak),
  };
}

export function canPurchase(
  coins: number,
  price: number,
  owned: boolean,
): boolean {
  return !owned && coins >= price;
}
