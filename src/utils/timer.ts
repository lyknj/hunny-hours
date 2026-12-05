import type { ActiveSession, TimerMode, TimerSettings } from '../types/game';

export function modeDurationMs(mode: TimerMode, settings: TimerSettings): number {
  switch (mode) {
    case 'focus':
      return settings.focusMinutes * 60_000;
    case 'shortBreak':
      return settings.shortBreakMinutes * 60_000;
    case 'longBreak':
      return settings.longBreakMinutes * 60_000;
  }
}

export function createSessionId(now = Date.now()): string {
  return `s-${now}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createIdleSession(
  mode: TimerMode,
  settings: TimerSettings,
  completedSessionIds: string[] = [],
): ActiveSession {
  return {
    mode,
    status: 'idle',
    endsAt: null,
    remainingMs: modeDurationMs(mode, settings),
    sessionId: createSessionId(),
    startedAt: null,
    completedSessionIds,
  };
}

/** Remaining ms based on absolute end time when running */
export function getRemainingMs(session: ActiveSession, now = Date.now()): number {
  if (session.status === 'running' && session.endsAt != null) {
    return Math.max(0, session.endsAt - now);
  }
  return Math.max(0, session.remainingMs);
}

export function isSessionComplete(session: ActiveSession, now = Date.now()): boolean {
  if (session.status !== 'running' || session.endsAt == null) return false;
  return now >= session.endsAt;
}

export function wasSessionRewarded(session: ActiveSession): boolean {
  return session.completedSessionIds.includes(session.sessionId);
}

export function startSession(session: ActiveSession, now = Date.now()): ActiveSession {
  if (session.status === 'running') return session;
  const remaining =
    session.status === 'paused' ? session.remainingMs : session.remainingMs;
  return {
    ...session,
    status: 'running',
    endsAt: now + remaining,
    remainingMs: remaining,
    startedAt: session.startedAt ?? now,
  };
}

export function pauseSession(session: ActiveSession, now = Date.now()): ActiveSession {
  if (session.status !== 'running') return session;
  return {
    ...session,
    status: 'paused',
    remainingMs: getRemainingMs(session, now),
    endsAt: null,
  };
}

export function resetSession(
  mode: TimerMode,
  settings: TimerSettings,
  completedSessionIds: string[],
): ActiveSession {
  return createIdleSession(mode, settings, completedSessionIds);
}

export function formatTime(ms: number): string {
  const totalSec = Math.ceil(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function nextModeAfterComplete(
  completedMode: TimerMode,
  completedFocusInCycle: number,
  settings: TimerSettings,
): { mode: TimerMode; nextFocusInCycle: number } {
  if (completedMode === 'focus') {
    const next = completedFocusInCycle + 1;
    if (next >= settings.sessionsUntilLongBreak) {
      return { mode: 'longBreak', nextFocusInCycle: 0 };
    }
    return { mode: 'shortBreak', nextFocusInCycle: next };
  }
  return { mode: 'focus', nextFocusInCycle: completedFocusInCycle };
}

/** Focus minutes actually completed for this session (for rewards) */
export function focusMinutesForSession(
  session: ActiveSession,
  settings: TimerSettings,
): number {
  if (session.mode !== 'focus') return 0;
  // Reward based on configured focus length (full session completion)
  return settings.focusMinutes;
}
