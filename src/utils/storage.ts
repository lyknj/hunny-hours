import {
  DEFAULT_TIMER_SETTINGS,
  SAVE_KEY,
  SAVE_VERSION,
  STARTER_EQUIPPED,
  STARTER_OWNED,
  STARTING_COINS,
} from '../config/constants';
import type { GameSave } from '../types/game';
import { createIdleSession } from './timer';

export function createDefaultSave(now = Date.now()): GameSave {
  return {
    version: SAVE_VERSION,
    createdAt: now,
    updatedAt: now,
    prefs: {
      companionId: 'anna',
      secondaryCompanionId: 'pooh',
      environmentId: 'cottage',
      dialogueEnabled: true,
      distractionFree: false,
      showSecondCompanion: true,
    },
    inventory: {
      ownedItemIds: [...STARTER_OWNED],
      equippedItemIds: [...STARTER_EQUIPPED],
    },
    birthday: {
      introSeen: false,
      giftOpened: false,
      envelopeOpened: false,
      photoOpened: false,
    },
    economy: {
      coins: STARTING_COINS,
      lastDailyBonusDate: null,
      rewardedSessionIds: [],
    },
    tasks: [],
    stats: {
      totalFocusMinutes: 0,
      totalSessions: 0,
      currentStreak: 0,
      bestStreak: 0,
      history: [],
      completedFocusCount: 0,
    },
    timer: {
      settings: { ...DEFAULT_TIMER_SETTINGS },
      session: createIdleSession('focus', DEFAULT_TIMER_SETTINGS),
      completedFocusInCycle: 0,
    },
    audio: {
      rain: 0,
      fireplace: 0.3,
      forest: 0,
      muted: false,
    },
  };
}

function migrate(raw: unknown): GameSave {
  const base = createDefaultSave();
  if (!raw || typeof raw !== 'object') return base;
  const data = raw as Partial<GameSave>;

  return {
    ...base,
    ...data,
    version: SAVE_VERSION,
    prefs: { ...base.prefs, ...data.prefs },
    inventory: {
      ownedItemIds: data.inventory?.ownedItemIds ?? base.inventory.ownedItemIds,
      equippedItemIds:
        data.inventory?.equippedItemIds ?? base.inventory.equippedItemIds,
    },
    birthday: { ...base.birthday, ...data.birthday },
    economy: { ...base.economy, ...data.economy },
    tasks: data.tasks ?? [],
    stats: {
      ...base.stats,
      ...data.stats,
      history: data.stats?.history ?? [],
    },
    timer: {
      settings: { ...base.timer.settings, ...data.timer?.settings },
      session: data.timer?.session
        ? {
            ...createIdleSession(
              data.timer.session.mode ?? 'focus',
              { ...base.timer.settings, ...data.timer?.settings },
              data.timer.session.completedSessionIds ?? [],
            ),
            ...data.timer.session,
          }
        : base.timer.session,
      completedFocusInCycle: data.timer?.completedFocusInCycle ?? 0,
    },
    audio: { ...base.audio, ...data.audio },
  };
}

export function loadSave(): GameSave {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultSave();
    return migrate(JSON.parse(raw));
  } catch {
    return createDefaultSave();
  }
}

export function persistSave(save: GameSave): void {
  const next = { ...save, updatedAt: Date.now(), version: SAVE_VERSION };
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(next));
  } catch {
    // quota / private mode — ignore
  }
}

export function clearSave(): void {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // ignore
  }
}
