import type { ShopItem } from '../types/game';
import { SHOP_DESCRIPTIONS } from './personalization';

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'sunflower-vase',
    name: 'sunflower vase',
    description: SHOP_DESCRIPTIONS['sunflower-vase'],
    price: 40,
    category: 'desk',
    starter: true,
  },
  {
    id: 'cactus',
    name: 'tiny cactus',
    description: SHOP_DESCRIPTIONS.cactus,
    price: 25,
    category: 'desk',
    starter: true,
  },
  {
    id: 'honey-pot',
    name: 'honey pot',
    description: SHOP_DESCRIPTIONS['honey-pot'],
    price: 35,
    category: 'desk',
  },
  {
    id: 'birthday-cupcake',
    name: 'birthday cupcake',
    description: SHOP_DESCRIPTIONS['birthday-cupcake'],
    price: 0,
    category: 'special',
    birthdayExclusive: true,
  },
  {
    id: 'stacked-books',
    name: 'stacked books',
    description: SHOP_DESCRIPTIONS['stacked-books'],
    price: 30,
    category: 'desk',
  },
  {
    id: 'fairy-lights',
    name: 'fairy lights',
    description: SHOP_DESCRIPTIONS['fairy-lights'],
    price: 55,
    category: 'wall',
  },
  {
    id: 'plush-bear',
    name: 'plush bear',
    description: SHOP_DESCRIPTIONS['plush-bear'],
    price: 45,
    category: 'floor',
  },
  {
    id: 'cozy-blanket',
    name: 'cozy blanket',
    description: SHOP_DESCRIPTIONS['cozy-blanket'],
    price: 40,
    category: 'floor',
  },
  {
    id: 'strawberry-mug',
    name: 'strawberry mug',
    description: SHOP_DESCRIPTIONS['strawberry-mug'],
    price: 28,
    category: 'desk',
  },
  {
    id: 'mushroom-lamp',
    name: 'mushroom lamp',
    description: SHOP_DESCRIPTIONS['mushroom-lamp'],
    price: 60,
    category: 'desk',
  },
  {
    id: 'pressed-flower',
    name: 'pressed flower frame',
    description: SHOP_DESCRIPTIONS['pressed-flower'],
    price: 38,
    category: 'wall',
  },
  {
    id: 'friendship-photo',
    name: 'friendship photo frame',
    description: SHOP_DESCRIPTIONS['friendship-photo'],
    price: 0,
    category: 'special',
    starter: true,
  },
  {
    id: 'tea-tray',
    name: 'tea tray',
    description: SHOP_DESCRIPTIONS['tea-tray'],
    price: 42,
    category: 'desk',
  },
  {
    id: 'window-plant',
    name: 'hanging plant',
    description: SHOP_DESCRIPTIONS['window-plant'],
    price: 48,
    category: 'wall',
  },
];

export function getShopItem(id: string): ShopItem | undefined {
  return SHOP_ITEMS.find((item) => item.id === id);
}
