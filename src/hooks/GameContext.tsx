import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
} from 'react';
import { getShopItem } from '../config/shop';
import type {
  CompanionId,
  DialogueCategory,
  EnvironmentId,
  GameSave,
  PanelId,
  TaskItem,
  TimerSettings,
} from '../types/game';
import { getAmbientMixer, playChime } from '../utils/audio';
import { isLateNight } from '../utils/dates';
import { milestoneMessage, pickDialogue } from '../utils/dialogue';
import { applyFocusCompletion, canPurchase } from '../utils/rewards';
import { loadSave, persistSave } from '../utils/storage';
import {
  createIdleSession,
  focusMinutesForSession,
  getRemainingMs,
  isSessionComplete,
  nextModeAfterComplete,
  pauseSession,
  resetSession,
  startSession,
  wasSessionRewarded,
} from '../utils/timer';

export interface DialogueBubble {
  id: string;
  text: string;
  companionId: CompanionId;
}

interface UiState {
  panel: PanelId;
  dialogue: DialogueBubble | null;
  toast: string | null;
  showBirthday: boolean;
  showLetter: boolean;
  showEnvelope: boolean;
  confetti: boolean;
}

type Action =
  | { type: 'HYDRATE'; save: GameSave }
  | { type: 'SET_PANEL'; panel: PanelId }
  | { type: 'SET_DIALOGUE'; dialogue: DialogueBubble | null }
  | { type: 'SET_TOAST'; toast: string | null }
  | { type: 'DISMISS_BIRTHDAY' }
  | { type: 'OPEN_GIFT' }
  | { type: 'REOPEN_KEEPSAKE' }
  | { type: 'SET_LETTER'; open: boolean }
  | { type: 'SET_ENVELOPE'; open: boolean }
  | { type: 'SET_CONFETTI'; on: boolean }
  | { type: 'TICK'; now: number }
  | { type: 'TIMER_START'; now: number }
  | { type: 'TIMER_PAUSE'; now: number }
  | { type: 'TIMER_RESET' }
  | { type: 'TIMER_SKIP'; now: number }
  | { type: 'UPDATE_SETTINGS'; settings: Partial<TimerSettings> }
  | { type: 'COMPLETE_SESSION'; now: number }
  | { type: 'SET_COMPANION'; id: CompanionId }
  | { type: 'SET_SECONDARY'; id: CompanionId | null }
  | { type: 'SET_ENV'; id: EnvironmentId }
  | { type: 'TOGGLE_PREF'; key: 'dialogueEnabled' | 'distractionFree' | 'showSecondCompanion' }
  | { type: 'ADD_TASK'; text: string }
  | { type: 'TOGGLE_TASK'; id: string }
  | { type: 'DELETE_TASK'; id: string }
  | { type: 'BUY_ITEM'; id: string }
  | { type: 'TOGGLE_EQUIP'; id: string }
  | { type: 'SET_AUDIO'; rain?: number; fireplace?: number; forest?: number; muted?: boolean }
  | { type: 'MARK_PHOTO' };

interface State {
  save: GameSave;
  ui: UiState;
}

function withSave(save: GameSave, patch: Partial<GameSave>): GameSave {
  return { ...save, ...patch, updatedAt: Date.now() };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'HYDRATE':
      return {
        save: action.save,
        ui: {
          ...state.ui,
          showBirthday: !action.save.birthday.introSeen,
        },
      };
    case 'SET_PANEL':
      return { ...state, ui: { ...state.ui, panel: action.panel } };
    case 'SET_DIALOGUE':
      return { ...state, ui: { ...state.ui, dialogue: action.dialogue } };
    case 'SET_TOAST':
      return { ...state, ui: { ...state.ui, toast: action.toast } };
    case 'DISMISS_BIRTHDAY':
      return {
        save: withSave(state.save, {
          birthday: { ...state.save.birthday, introSeen: true },
        }),
        ui: { ...state.ui, showBirthday: false, confetti: false },
      };
    case 'OPEN_GIFT':
      return {
        save: withSave(state.save, {
          birthday: { ...state.save.birthday, giftOpened: true },
        }),
        ui: { ...state.ui, confetti: true },
      };
    case 'REOPEN_KEEPSAKE':
      return {
        ...state,
        ui: { ...state.ui, showBirthday: true, confetti: false },
      };
    case 'SET_LETTER':
      return {
        save: action.open
          ? withSave(state.save, {
              birthday: { ...state.save.birthday, photoOpened: true },
            })
          : state.save,
        ui: { ...state.ui, showLetter: action.open },
      };
    case 'SET_ENVELOPE':
      return {
        save: action.open
          ? withSave(state.save, {
              birthday: { ...state.save.birthday, envelopeOpened: true },
            })
          : state.save,
        ui: { ...state.ui, showEnvelope: action.open },
      };
    case 'SET_CONFETTI':
      return { ...state, ui: { ...state.ui, confetti: action.on } };
    case 'MARK_PHOTO':
      return {
        save: withSave(state.save, {
          birthday: { ...state.save.birthday, photoOpened: true },
        }),
        ui: state.ui,
      };
    case 'UPDATE_SETTINGS': {
      const settings = { ...state.save.timer.settings, ...action.settings };
      const session =
        state.save.timer.session.status === 'idle'
          ? createIdleSession(
              state.save.timer.session.mode,
              settings,
              state.save.timer.session.completedSessionIds,
            )
          : state.save.timer.session;
      return {
        ...state,
        save: withSave(state.save, {
          timer: { ...state.save.timer, settings, session },
        }),
      };
    }
    case 'TIMER_START': {
      const session = startSession(state.save.timer.session, action.now);
      return {
        ...state,
        save: withSave(state.save, {
          timer: { ...state.save.timer, session },
        }),
      };
    }
    case 'TIMER_PAUSE': {
      const session = pauseSession(state.save.timer.session, action.now);
      return {
        ...state,
        save: withSave(state.save, {
          timer: { ...state.save.timer, session },
        }),
      };
    }
    case 'TIMER_RESET': {
      const session = resetSession(
        state.save.timer.session.mode,
        state.save.timer.settings,
        state.save.timer.session.completedSessionIds,
      );
      return {
        ...state,
        save: withSave(state.save, {
          timer: { ...state.save.timer, session },
        }),
      };
    }
    case 'TICK': {
      if (!isSessionComplete(state.save.timer.session, action.now)) return state;
      return reducer(state, { type: 'COMPLETE_SESSION', now: action.now });
    }
    case 'TIMER_SKIP': {
      const { session, settings, completedFocusInCycle } = state.save.timer;
      const next = nextModeAfterComplete(
        session.mode,
        completedFocusInCycle,
        settings,
      );
      // Skip advances without rewards (no double-count risk)
      return {
        ...state,
        save: withSave(state.save, {
          timer: {
            settings,
            completedFocusInCycle: next.nextFocusInCycle,
            session: createIdleSession(
              next.mode,
              settings,
              session.completedSessionIds,
            ),
          },
        }),
        ui: {
          ...state.ui,
          toast: 'skipped ahead',
        },
      };
    }
    case 'COMPLETE_SESSION': {
      const now = action.now;
      const { session, settings, completedFocusInCycle } = state.save.timer;

      if (session.completedSessionIds.includes(session.sessionId)) {
        return state;
      }
      if (wasSessionRewarded(session)) {
        return state;
      }

      const completedIds = [
        ...session.completedSessionIds,
        session.sessionId,
      ].slice(-200);

      let economy = state.save.economy;
      let stats = state.save.stats;
      let toast: string | null = state.ui.toast;
      let confetti = state.ui.confetti;
      let dialogue = state.ui.dialogue;

      if (session.mode === 'focus') {
        const reward = applyFocusCompletion({
          sessionId: session.sessionId,
          focusMinutes: focusMinutesForSession(session, settings),
          economy,
          stats,
          now,
        });
        economy = reward.economy;
        stats = reward.stats;
        if (!reward.alreadyRewarded) {
          const parts = [`+${reward.coinsEarned} hunny coins`];
          if (reward.dailyBonusEarned) {
            parts.push(`+${reward.dailyBonusEarned} daily goal bonus`);
          }
          toast = parts.join(' · ');
          confetti = true;
          const mile = milestoneMessage(stats.completedFocusCount);
          if (mile && state.save.prefs.dialogueEnabled) {
            dialogue = {
              id: `d-${now}`,
              text: mile,
              companionId: state.save.prefs.companionId,
            };
          } else if (state.save.prefs.dialogueEnabled) {
            dialogue = {
              id: `d-${now}`,
              text: pickDialogue(state.save.prefs.companionId, 'sessionComplete'),
              companionId: state.save.prefs.companionId,
            };
          }
        }
      } else if (state.save.prefs.dialogueEnabled) {
        dialogue = {
          id: `d-${now}`,
          text: pickDialogue(state.save.prefs.companionId, 'break'),
          companionId: state.save.prefs.companionId,
        };
      }

      const next = nextModeAfterComplete(
        session.mode,
        completedFocusInCycle,
        settings,
      );
      let nextSession = createIdleSession(
        settings.autoTransition ? next.mode : session.mode,
        settings,
        completedIds,
      );

      if (settings.autoTransition) {
        nextSession = startSession(nextSession, now);
      }

      return {
        save: withSave(state.save, {
          economy,
          stats,
          timer: {
            settings,
            completedFocusInCycle: next.nextFocusInCycle,
            session: nextSession,
          },
        }),
        ui: { ...state.ui, toast, confetti, dialogue },
      };
    }
    case 'SET_COMPANION':
      return {
        ...state,
        save: withSave(state.save, {
          prefs: { ...state.save.prefs, companionId: action.id },
        }),
      };
    case 'SET_SECONDARY':
      return {
        ...state,
        save: withSave(state.save, {
          prefs: { ...state.save.prefs, secondaryCompanionId: action.id },
        }),
      };
    case 'SET_ENV':
      return {
        ...state,
        save: withSave(state.save, {
          prefs: { ...state.save.prefs, environmentId: action.id },
        }),
      };
    case 'TOGGLE_PREF':
      return {
        ...state,
        save: withSave(state.save, {
          prefs: {
            ...state.save.prefs,
            [action.key]: !state.save.prefs[action.key],
          },
        }),
      };
    case 'ADD_TASK': {
      const task: TaskItem = {
        id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        text: action.text.trim(),
        done: false,
        createdAt: Date.now(),
      };
      if (!task.text) return state;
      return {
        ...state,
        save: withSave(state.save, {
          tasks: [...state.save.tasks, task],
        }),
      };
    }
    case 'TOGGLE_TASK':
      return {
        ...state,
        save: withSave(state.save, {
          tasks: state.save.tasks.map((t) =>
            t.id === action.id ? { ...t, done: !t.done } : t,
          ),
        }),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        save: withSave(state.save, {
          tasks: state.save.tasks.filter((t) => t.id !== action.id),
        }),
      };
    case 'BUY_ITEM': {
      const item = getShopItem(action.id);
      if (!item) return state;
      const owned = state.save.inventory.ownedItemIds.includes(item.id);
      if (item.price === 0 && !owned) {
        // free claim
      } else if (!canPurchase(state.save.economy.coins, item.price, owned)) {
        return {
          ...state,
          ui: { ...state.ui, toast: 'not enough hunny coins yet' },
        };
      }
      if (owned) return state;
      return {
        save: withSave(state.save, {
          economy: {
            ...state.save.economy,
            coins: state.save.economy.coins - item.price,
          },
          inventory: {
            ownedItemIds: [...state.save.inventory.ownedItemIds, item.id],
            equippedItemIds: [
              ...state.save.inventory.equippedItemIds,
              item.id,
            ],
          },
        }),
        ui: { ...state.ui, toast: `got ${item.name}` },
      };
    }
    case 'TOGGLE_EQUIP': {
      const { ownedItemIds, equippedItemIds } = state.save.inventory;
      if (!ownedItemIds.includes(action.id)) return state;
      const equipped = equippedItemIds.includes(action.id);
      return {
        ...state,
        save: withSave(state.save, {
          inventory: {
            ownedItemIds,
            equippedItemIds: equipped
              ? equippedItemIds.filter((id) => id !== action.id)
              : [...equippedItemIds, action.id],
          },
        }),
      };
    }
    case 'SET_AUDIO':
      return {
        ...state,
        save: withSave(state.save, {
          audio: {
            rain: action.rain ?? state.save.audio.rain,
            fireplace: action.fireplace ?? state.save.audio.fireplace,
            forest: action.forest ?? state.save.audio.forest,
            muted: action.muted ?? state.save.audio.muted,
          },
        }),
      };
    default:
      return state;
  }
}

interface GameApi {
  save: GameSave;
  ui: UiState;
  remainingMs: number;
  dispatch: Dispatch<Action>;
  speak: (category: DialogueCategory, companionId?: CompanionId) => void;
  dismissDialogue: () => void;
}

const GameContext = createContext<GameApi | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    const save = loadSave();
    return {
      save,
      ui: {
        panel: 'none' as PanelId,
        dialogue: null,
        toast: null,
        showBirthday: !save.birthday.introSeen,
        showLetter: false,
        showEnvelope: false,
        confetti: false,
      },
    };
  });

  const greeted = useRef(false);
  // Force re-render while running so absolute-time remaining updates on screen
  const [now, setNow] = useState(() => Date.now());
  const remainingMs = getRemainingMs(state.save.timer.session, now);

  useEffect(() => {
    persistSave(state.save);
  }, [state.save]);

  // timer tick — always refresh `now` so the display counts down
  useEffect(() => {
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      dispatch({ type: 'TICK', now: t });
    }, 250);
    return () => window.clearInterval(id);
  }, []);

  // audio sync
  useEffect(() => {
    const mixer = getAmbientMixer();
    mixer.setMuted(state.save.audio.muted);
    mixer.setLevel('rain', state.save.audio.rain);
    mixer.setLevel('fireplace', state.save.audio.fireplace);
    mixer.setLevel('forest', state.save.audio.forest);
  }, [state.save.audio]);

  // greeting / late night / return visit once per load
  useEffect(() => {
    if (greeted.current || state.ui.showBirthday) return;
    if (!state.save.prefs.dialogueEnabled) return;
    greeted.current = true;
    const category: DialogueCategory = isLateNight()
      ? 'lateNight'
      : state.save.stats.totalSessions > 0
        ? 'returnVisit'
        : 'greeting';
    const text = pickDialogue(state.save.prefs.companionId, category);
    dispatch({
      type: 'SET_DIALOGUE',
      dialogue: {
        id: `greet-${Date.now()}`,
        text,
        companionId: state.save.prefs.companionId,
      },
    });
  }, [
    state.ui.showBirthday,
    state.save.prefs.dialogueEnabled,
    state.save.prefs.companionId,
    state.save.stats.totalSessions,
  ]);

  // clear toast
  useEffect(() => {
    if (!state.ui.toast) return;
    const t = window.setTimeout(
      () => dispatch({ type: 'SET_TOAST', toast: null }),
      3200,
    );
    return () => window.clearTimeout(t);
  }, [state.ui.toast]);

  // clear confetti
  useEffect(() => {
    if (!state.ui.confetti) return;
    const t = window.setTimeout(
      () => dispatch({ type: 'SET_CONFETTI', on: false }),
      2800,
    );
    return () => window.clearTimeout(t);
  }, [state.ui.confetti]);

  // soft during-focus line every ~2.5 minutes while focusing
  useEffect(() => {
    const { session } = state.save.timer;
    if (
      !state.save.prefs.dialogueEnabled ||
      session.status !== 'running' ||
      session.mode !== 'focus'
    ) {
      return;
    }
    const id = window.setInterval(() => {
      dispatch({
        type: 'SET_DIALOGUE',
        dialogue: {
          id: `focus-${Date.now()}`,
          text: pickDialogue(state.save.prefs.companionId, 'duringFocus'),
          companionId: state.save.prefs.companionId,
        },
      });
    }, 150_000);
    return () => window.clearInterval(id);
  }, [
    state.save.timer.session.status,
    state.save.timer.session.mode,
    state.save.prefs.dialogueEnabled,
    state.save.prefs.companionId,
  ]);

  // chime on focus complete toast
  const prevSessions = useRef(state.save.stats.totalSessions);
  useEffect(() => {
    if (state.save.stats.totalSessions > prevSessions.current) {
      if (state.save.timer.settings.soundEnabled) playChime();
    }
    prevSessions.current = state.save.stats.totalSessions;
  }, [state.save.stats.totalSessions, state.save.timer.settings.soundEnabled]);

  const speak = useCallback(
    (category: DialogueCategory, companionId?: CompanionId) => {
      if (!state.save.prefs.dialogueEnabled) return;
      const id = companionId ?? state.save.prefs.companionId;
      dispatch({
        type: 'SET_DIALOGUE',
        dialogue: {
          id: `d-${Date.now()}`,
          text: pickDialogue(id, category),
          companionId: id,
        },
      });
    },
    [state.save.prefs.dialogueEnabled, state.save.prefs.companionId],
  );

  const dismissDialogue = useCallback(() => {
    dispatch({ type: 'SET_DIALOGUE', dialogue: null });
  }, []);

  const api = useMemo<GameApi>(
    () => ({
      save: state.save,
      ui: state.ui,
      remainingMs,
      dispatch,
      speak,
      dismissDialogue,
    }),
    [state.save, state.ui, remainingMs, speak, dismissDialogue],
  );

  return <GameContext.Provider value={api}>{children}</GameContext.Provider>;
}

export function useGame(): GameApi {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
