export type CompanionId = 'anna' | 'pooh' | 'piglet' | 'eeyore' | 'tigger';

export type CompanionState = 'idle' | 'study' | 'break' | 'celebrate' | 'sleep';

export type EnvironmentId = 'cottage' | 'rainy' | 'midnight';

export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export type TimerStatus = 'idle' | 'running' | 'paused';

export type DialogueCategory =
  | 'greeting'
  | 'focusStart'
  | 'duringFocus'
  | 'break'
  | 'sessionComplete'
  | 'returnVisit'
  | 'lateNight'
  | 'clicked'
  | 'milestone';

export type PanelId = 'none' | 'tasks' | 'shop' | 'stats' | 'settings' | 'audio' | 'letter';

export interface TimerSettings {
  focusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  sessionsUntilLongBreak: number;
  autoTransition: boolean;
  soundEnabled: boolean;
}

export interface ActiveSession {
  mode: TimerMode;
  status: TimerStatus;
  /** Absolute end timestamp (ms) while running */
  endsAt: number | null;
  /** Remaining ms when paused */
  remainingMs: number;
  /** Unique id so completion rewards are idempotent */
  sessionId: string;
  startedAt: number | null;
  completedSessionIds: string[];
}

export interface TaskItem {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
}

export interface DayStudyRecord {
  date: string; // YYYY-MM-DD
  focusMinutes: number;
  sessionsCompleted: number;
}

export interface Preferences {
  companionId: CompanionId;
  secondaryCompanionId: CompanionId | null;
  environmentId: EnvironmentId;
  dialogueEnabled: boolean;
  distractionFree: boolean;
  showSecondCompanion: boolean;
}

export interface InventoryState {
  ownedItemIds: string[];
  equippedItemIds: string[];
}

export interface BirthdayState {
  introSeen: boolean;
  giftOpened: boolean;
  envelopeOpened: boolean;
  photoOpened: boolean;
}

export interface EconomyState {
  coins: number;
  lastDailyBonusDate: string | null;
  rewardedSessionIds: string[];
}

export interface StudyStats {
  totalFocusMinutes: number;
  totalSessions: number;
  currentStreak: number;
  bestStreak: number;
  history: DayStudyRecord[];
  completedFocusCount: number;
}

export interface GameSave {
  version: number;
  createdAt: number;
  updatedAt: number;
  prefs: Preferences;
  inventory: InventoryState;
  birthday: BirthdayState;
  economy: EconomyState;
  tasks: TaskItem[];
  stats: StudyStats;
  timer: {
    settings: TimerSettings;
    session: ActiveSession;
    completedFocusInCycle: number;
  };
  audio: {
    rain: number;
    fireplace: number;
    forest: number;
    muted: boolean;
  };
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'desk' | 'shelf' | 'wall' | 'floor' | 'special';
  starter?: boolean;
  birthdayExclusive?: boolean;
}
