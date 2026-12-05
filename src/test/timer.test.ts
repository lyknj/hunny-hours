import { describe, expect, it } from 'vitest';
import { DEFAULT_TIMER_SETTINGS } from '../config/constants';
import {
  createIdleSession,
  getRemainingMs,
  isSessionComplete,
  nextModeAfterComplete,
  pauseSession,
  startSession,
  wasSessionRewarded,
} from '../utils/timer';

describe('timer absolute timestamps', () => {
  it('counts down from endsAt while running', () => {
    const idle = createIdleSession('focus', {
      ...DEFAULT_TIMER_SETTINGS,
      focusMinutes: 25,
    });
    const now = 1_000_000;
    const running = startSession(idle, now);
    expect(running.status).toBe('running');
    expect(running.endsAt).toBe(now + 25 * 60_000);
    expect(getRemainingMs(running, now + 60_000)).toBe(24 * 60_000);
  });

  it('pauses with remaining ms and clears endsAt', () => {
    const now = 5_000_000;
    const running = startSession(
      createIdleSession('focus', {
        ...DEFAULT_TIMER_SETTINGS,
        focusMinutes: 10,
      }),
      now,
    );
    const paused = pauseSession(running, now + 120_000);
    expect(paused.status).toBe('paused');
    expect(paused.endsAt).toBeNull();
    expect(paused.remainingMs).toBe(8 * 60_000);
  });

  it('detects completion via absolute time', () => {
    const now = 2_000_000;
    const running = startSession(
      createIdleSession('shortBreak', {
        ...DEFAULT_TIMER_SETTINGS,
        shortBreakMinutes: 5,
      }),
      now,
    );
    expect(isSessionComplete(running, now + 4 * 60_000)).toBe(false);
    expect(isSessionComplete(running, now + 5 * 60_000)).toBe(true);
  });

  it('tracks rewarded session ids for idempotency', () => {
    const session = {
      ...createIdleSession('focus', DEFAULT_TIMER_SETTINGS),
      sessionId: 's-abc',
      completedSessionIds: ['s-abc'],
    };
    expect(wasSessionRewarded(session)).toBe(true);
  });

  it('chooses long break after N focus sessions', () => {
    const settings = {
      ...DEFAULT_TIMER_SETTINGS,
      sessionsUntilLongBreak: 4,
    };
    expect(nextModeAfterComplete('focus', 3, settings)).toEqual({
      mode: 'longBreak',
      nextFocusInCycle: 0,
    });
    expect(nextModeAfterComplete('focus', 1, settings)).toEqual({
      mode: 'shortBreak',
      nextFocusInCycle: 2,
    });
    expect(nextModeAfterComplete('shortBreak', 2, settings)).toEqual({
      mode: 'focus',
      nextFocusInCycle: 2,
    });
  });
});
