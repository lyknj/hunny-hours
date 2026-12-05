import { describe, expect, it } from 'vitest';
import {
  COINS_PER_FOCUS_MINUTE,
  DAILY_GOAL_BONUS,
  DAILY_GOAL_MINUTES,
} from '../config/personalization';
import { applyFocusCompletion, canPurchase } from '../utils/rewards';
import type { EconomyState, StudyStats } from '../types/game';

const emptyEconomy = (): EconomyState => ({
  coins: 190,
  lastDailyBonusDate: null,
  rewardedSessionIds: [],
});

const emptyStats = (): StudyStats => ({
  totalFocusMinutes: 0,
  totalSessions: 0,
  currentStreak: 0,
  bestStreak: 0,
  history: [],
  completedFocusCount: 0,
});

describe('focus rewards', () => {
  it('pays coins per focus minute once per session id', () => {
    const first = applyFocusCompletion({
      sessionId: 's1',
      focusMinutes: 25,
      economy: emptyEconomy(),
      stats: emptyStats(),
      now: Date.parse('2026-05-01T12:00:00'),
    });
    expect(first.alreadyRewarded).toBe(false);
    expect(first.coinsEarned).toBe(25 * COINS_PER_FOCUS_MINUTE);
    expect(first.economy.coins).toBe(190 + 25 + DAILY_GOAL_BONUS);
    expect(first.dailyBonusEarned).toBe(DAILY_GOAL_BONUS);

    const second = applyFocusCompletion({
      sessionId: 's1',
      focusMinutes: 25,
      economy: first.economy,
      stats: first.stats,
      now: Date.parse('2026-05-01T13:00:00'),
    });
    expect(second.alreadyRewarded).toBe(true);
    expect(second.coinsEarned).toBe(0);
    expect(second.economy.coins).toBe(first.economy.coins);
  });

  it('grants daily bonus only once per day', () => {
    const now = Date.parse('2026-05-02T10:00:00');
    const first = applyFocusCompletion({
      sessionId: 'a',
      focusMinutes: DAILY_GOAL_MINUTES,
      economy: emptyEconomy(),
      stats: emptyStats(),
      now,
    });
    expect(first.dailyBonusEarned).toBe(DAILY_GOAL_BONUS);

    const second = applyFocusCompletion({
      sessionId: 'b',
      focusMinutes: 25,
      economy: first.economy,
      stats: first.stats,
      now: now + 3600_000,
    });
    expect(second.dailyBonusEarned).toBe(0);
    expect(second.coinsEarned).toBe(25);
  });

  it('updates streak and history', () => {
    const now = Date.parse('2026-05-03T09:00:00');
    const result = applyFocusCompletion({
      sessionId: 'c',
      focusMinutes: 25,
      economy: emptyEconomy(),
      stats: emptyStats(),
      now,
    });
    expect(result.stats.totalSessions).toBe(1);
    expect(result.stats.currentStreak).toBe(1);
    expect(result.stats.history[0]?.date).toBe('2026-05-03');
  });
});

describe('purchase gate', () => {
  it('blocks owned or unaffordable items', () => {
    expect(canPurchase(10, 20, false)).toBe(false);
    expect(canPurchase(50, 20, true)).toBe(false);
    expect(canPurchase(50, 20, false)).toBe(true);
  });
});
