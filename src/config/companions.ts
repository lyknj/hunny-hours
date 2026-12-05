import type { CompanionId } from '../types/game';
import {
  ANNA_DESCRIPTION,
  ANNA_DIALOGUE,
  ANNA_DISPLAY_NAME,
  COMPANION_DIALOGUE,
} from './personalization';

export interface CompanionDef {
  id: CompanionId;
  name: string;
  description: string;
  /** Optional PNG paths; SVG fallback used when missing */
  imagePaths: {
    study: string;
    break: string;
    celebrate: string;
  };
  dialogue: Record<string, readonly string[]>;
  accent: string;
}

export const COMPANIONS: Record<CompanionId, CompanionDef> = {
  anna: {
    id: 'anna',
    name: ANNA_DISPLAY_NAME,
    description: ANNA_DESCRIPTION,
    imagePaths: {
      study: '/assets/companions/anna-study.png',
      break: '/assets/companions/anna-break.png',
      celebrate: '/assets/companions/anna-celebrate.png',
    },
    dialogue: ANNA_DIALOGUE,
    accent: '#d4a5a5',
  },
  pooh: {
    id: 'pooh',
    name: 'pooh',
    description: 'a bear of very little brain and very big heart.',
    imagePaths: {
      study: '/assets/companions/pooh-study.png',
      break: '/assets/companions/pooh-break.png',
      celebrate: '/assets/companions/pooh-celebrate.png',
    },
    dialogue: COMPANION_DIALOGUE.pooh,
    accent: '#e6b84d',
  },
  piglet: {
    id: 'piglet',
    name: 'piglet',
    description: 'small, soft-spoken, and braver than he knows.',
    imagePaths: {
      study: '/assets/companions/piglet-study.png',
      break: '/assets/companions/piglet-break.png',
      celebrate: '/assets/companions/piglet-celebrate.png',
    },
    dialogue: COMPANION_DIALOGUE.piglet,
    accent: '#f2c4c4',
  },
  eeyore: {
    id: 'eeyore',
    name: 'eeyore',
    description: 'gloomy on the outside, loyal underneath.',
    imagePaths: {
      study: '/assets/companions/eeyore-study.png',
      break: '/assets/companions/eeyore-break.png',
      celebrate: '/assets/companions/eeyore-celebrate.png',
    },
    dialogue: COMPANION_DIALOGUE.eeyore,
    accent: '#7a8b99',
  },
  tigger: {
    id: 'tigger',
    name: 'tigger',
    description: 'bouncy energy, somehow still study-compatible.',
    imagePaths: {
      study: '/assets/companions/tigger-study.png',
      break: '/assets/companions/tigger-break.png',
      celebrate: '/assets/companions/tigger-celebrate.png',
    },
    dialogue: COMPANION_DIALOGUE.tigger,
    accent: '#e0893a',
  },
};

export const COMPANION_LIST = Object.values(COMPANIONS);
