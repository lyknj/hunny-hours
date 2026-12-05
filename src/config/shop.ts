import type { ShopItem } from '../types/game';

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'sunflower-vase',
    name: 'sunflower vase',
    description: 'a cheerful vase of sunflowers for the windowsill.',
    price: 40,
    category: 'desk',
    starter: true,
  },
  {
    id: 'cactus',
    name: 'tiny cactus',
    description: 'low maintenance, high vibes. sits by your notes.',
    price: 25,
    category: 'desk',
    starter: true,
  },
  {
    id: 'honey-pot',
    name: 'honey pot',
    description: 'a little pot of hunny. mostly for morale.',
    price: 35,
    category: 'desk',
  },
  {
    id: 'birthday-cupcake',
    name: 'birthday cupcake',
    description: 'frosted just for helen. a birthday exclusive.',
    price: 0,
    category: 'special',
    birthdayExclusive: true,
  },
  {
    id: 'stacked-books',
    name: 'stacked books',
    description: 'well-loved volumes with soft worn spines.',
    price: 30,
    category: 'desk',
  },
  {
    id: 'fairy-lights',
    name: 'fairy lights',
    description: 'warm string lights along the wall.',
    price: 55,
    category: 'wall',
  },
  {
    id: 'plush-bear',
    name: 'plush bear',
    description: 'a soft bear for when courage needs a hug.',
    price: 45,
    category: 'floor',
  },
  {
    id: 'cozy-blanket',
    name: 'cozy blanket',
    description: 'draped over the chair — instant comfort.',
    price: 40,
    category: 'floor',
  },
  {
    id: 'strawberry-mug',
    name: 'strawberry mug',
    description: 'steam optional. sweetness included.',
    price: 28,
    category: 'desk',
  },
  {
    id: 'mushroom-lamp',
    name: 'mushroom lamp',
    description: 'a soft glow shaped like a woodland mushroom.',
    price: 60,
    category: 'desk',
  },
  {
    id: 'pressed-flower',
    name: 'pressed flower frame',
    description: 'a delicate bloom preserved behind glass.',
    price: 38,
    category: 'wall',
  },
  {
    id: 'friendship-photo',
    name: 'friendship photo frame',
    description: 'a keepsake frame — click it for a letter.',
    price: 0,
    category: 'special',
    starter: true,
  },
  {
    id: 'tea-tray',
    name: 'tea tray',
    description: 'cups waiting for a shared break.',
    price: 42,
    category: 'desk',
  },
  {
    id: 'window-plant',
    name: 'hanging plant',
    description: 'trailing leaves by the window light.',
    price: 48,
    category: 'wall',
  },
];

export function getShopItem(id: string): ShopItem | undefined {
  return SHOP_ITEMS.find((item) => item.id === id);
}
