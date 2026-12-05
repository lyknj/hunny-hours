import { describe, expect, it } from 'vitest';
import {
  ANNA_LINES,
  APP_SUBTITLE,
  BIRTHDAY_HEADLINE,
  BIRTHDAY_SUBTITLE,
  BIRTHDAY_WELCOME,
  ENVELOPE_NOTE,
  ENVELOPE_TITLE,
  FRIENDSHIP_LETTER,
  FRIENDSHIP_LETTER_TITLE,
  PHOTO_CAPTION,
  SHOP_DESCRIPTIONS,
} from '../config/personalization';
import { SHOP_ITEMS } from '../config/shop';
import { SAVE_KEY, SAVE_VERSION } from '../config/constants';
import { pickDialogue, resetDialogueMemory } from '../utils/dialogue';

describe('gift copy', () => {
  it('keeps the birthday letter exactly', () => {
    expect(FRIENDSHIP_LETTER_TITLE).toBe('HAPPY BIRTHDAY!!!');
    expect(FRIENDSHIP_LETTER).toBe(`hi helen,

i'll keep it short and sweet here, but HAPPY HAPPY BIRTHDAY!! i hope you have the best day (and year) ever, i can't believe you're 19?!?! no matter how many miles apart we are, i hope you know i'm always thinking of you and always here for you. WE will make the meetup (at each others respective colleges) happen at some point, but for now, i hope you enjoy my attempt at making you never feel alone w/ the help of winnie the pooh & friends :)

sincerely,
anna`);
  });

  it('keeps the opening welcome exactly', () => {
    expect(BIRTHDAY_HEADLINE).toBe('WELCOME TO HUNNY HOURS!!');
    expect(BIRTHDAY_SUBTITLE).toBe('aka your own personalized study space :D');
    expect(BIRTHDAY_WELCOME).toBe(
      "i hope you find this a peaceful place (or tab?) you can return to!! me (and the hundred acre friends) will be vibing with you at all times hehe anyways enclosed as a part of your 19th birthday gift is 190 hunny coins (yes i know i'm very creative) and a birthday cupcake for your desk <3",
    );
  });

  it('keeps the hidden note exactly', () => {
    expect(ENVELOPE_TITLE).toBe('SUPER hidden note');
    expect(ENVELOPE_NOTE).toBe(`hi! congrats on finding me (the super duper hidden envelope note). your reward is...a second letter (spot the puns hehe)

hell-en yeah, it's your birthday! i hope your day is full of cakes and candles and joy and happiness and laughter! helen back and enjoy the cake, you highkey popped off this past year, and i can't wait to celebrate with you in sd. after all, you know what they call a birthday party for helen...a helen-good time! anyways, you're one in a helen and i genuinely love you to the moon and back. see you soon :)`);
    expect(PHOTO_CAPTION).toBe('study buddies, even from miles away ♡');
  });

  it('keeps the header subtitle and shop blurbs exactly', () => {
    expect(APP_SUBTITLE).toBe("helen & anna's study spot");
    expect(SHOP_DESCRIPTIONS).toEqual({
      'sunflower-vase': 'happy jolly lil vase of sunflowers for the windowsill',
      cactus: 'low maintenance af, will always support you in #hatingmen',
      'honey-pot': 'a little pot of hunny (for morale & sweetness)',
      'birthday-cupcake': 'frosted just for you!! birthday exclusive!!!!',
      'stacked-books': 'all of my fav books (just for your library) hehe',
      'fairy-lights': 'straight from my home to ur dorm :)',
      'plush-bear': '#throwback to our sleepover(s)',
      'cozy-blanket': 'for the cold cold cold seattle nights :(',
      'strawberry-mug': 'coffee not included but love & warmth very much included!!',
      'mushroom-lamp': 'muuuushroooommm',
      'pressed-flower': 'cute af bloom preserved behind glass',
      'friendship-photo': 'CLICK ME!!',
      'tea-tray': 'perfect for ur own lil tea party',
      'window-plant': 'reminiscent of the ones in your bedroom @ home <3',
    });
    for (const item of SHOP_ITEMS) {
      expect(item.description).toBe(
        SHOP_DESCRIPTIONS[item.id as keyof typeof SHOP_DESCRIPTIONS],
      );
    }
  });

  it('does not bump the save version', () => {
    expect(SAVE_KEY).toBe('hunny-hours-save');
    expect(SAVE_VERSION).toBe(1);
  });
});

describe('anna dialogue', () => {
  it('uses only her cheers and does not repeat back to back', () => {
    resetDialogueMemory();
    const said: string[] = [];
    for (let i = 0; i < 12; i += 1) {
      said.push(pickDialogue('anna', i % 2 === 0 ? 'clicked' : 'focusStart', () => 0));
    }
    for (const line of said) {
      expect(ANNA_LINES).toContain(line);
    }
    for (let i = 1; i < said.length; i += 1) {
      expect(said[i]).not.toBe(said[i - 1]);
    }
  });
});
