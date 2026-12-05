import type { EnvironmentId, TimerSettings } from '../types/game';
import { STARTING_COINS } from './personalization';

export const SAVE_KEY = 'hunny-hours-save';
export const SAVE_VERSION = 1;

export const DEFAULT_TIMER_SETTINGS: TimerSettings = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  sessionsUntilLongBreak: 4,
  autoTransition: true,
  soundEnabled: true,
};

export const ENVIRONMENTS: {
  id: EnvironmentId;
  name: string;
  description: string;
}[] = [
  {
    id: 'cottage',
    name: 'hundred acre cottage',
    description: 'warm wood, afternoon honey light.',
  },
  {
    id: 'rainy',
    name: 'rainy bedroom',
    description: 'soft rain on the pane, kettle weather.',
  },
  {
    id: 'midnight',
    name: 'midnight study',
    description: 'lamp glow, quiet stars, deep focus.',
  },
];

export const STARTER_OWNED = [
  'sunflower-vase',
  'cactus',
  'friendship-photo',
  'birthday-cupcake',
];

export const STARTER_EQUIPPED = [
  'sunflower-vase',
  'friendship-photo',
  'birthday-cupcake',
];

export { STARTING_COINS };
