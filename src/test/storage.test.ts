import { beforeEach, describe, expect, it } from 'vitest';
import { SAVE_KEY, STARTING_COINS } from '../config/constants';
import {
  clearSave,
  createDefaultSave,
  loadSave,
  persistSave,
} from '../utils/storage';

describe('persistence', () => {
  beforeEach(() => {
    clearSave();
  });

  it('creates a default save with birthday coins and starters', () => {
    const save = createDefaultSave();
    expect(save.economy.coins).toBe(STARTING_COINS);
    expect(save.birthday.introSeen).toBe(false);
    expect(save.inventory.ownedItemIds).toContain('birthday-cupcake');
    expect(save.inventory.ownedItemIds).toContain('friendship-photo');
  });

  it('round-trips through localStorage', () => {
    const save = createDefaultSave();
    save.economy.coins = 42;
    save.birthday.introSeen = true;
    persistSave(save);
    const loaded = loadSave();
    expect(loaded.economy.coins).toBe(42);
    expect(loaded.birthday.introSeen).toBe(true);
    expect(localStorage.getItem(SAVE_KEY)).toBeTruthy();
  });

  it('migrates corrupt/partial json safely', () => {
    localStorage.setItem(SAVE_KEY, '{"version":0,"economy":{"coins":7}}');
    const loaded = loadSave();
    expect(loaded.economy.coins).toBe(7);
    expect(loaded.prefs.companionId).toBe('anna');
    expect(loaded.timer.settings.focusMinutes).toBe(25);
  });
});
