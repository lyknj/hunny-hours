import { describe, expect, it } from 'vitest';
import { SHOP_ITEMS } from '../config/shop';
import { canPurchase } from '../utils/rewards';
import { createDefaultSave } from '../utils/storage';

describe('shop inventory', () => {
  it('ships at least 12 catalog items including birthday exclusive', () => {
    expect(SHOP_ITEMS.length).toBeGreaterThanOrEqual(12);
    expect(SHOP_ITEMS.some((i) => i.id === 'birthday-cupcake')).toBe(true);
    expect(SHOP_ITEMS.some((i) => i.id === 'friendship-photo')).toBe(true);
  });

  it('starts with free starters owned and equippable', () => {
    const save = createDefaultSave();
    expect(save.inventory.ownedItemIds).toEqual(
      expect.arrayContaining([
        'sunflower-vase',
        'cactus',
        'friendship-photo',
        'birthday-cupcake',
      ]),
    );
    expect(save.inventory.equippedItemIds).toContain('friendship-photo');
    const honey = SHOP_ITEMS.find((i) => i.id === 'honey-pot')!;
    expect(canPurchase(save.economy.coins, honey.price, false)).toBe(true);
  });
});
