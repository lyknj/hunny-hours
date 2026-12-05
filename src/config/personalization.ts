/**
 * ============================================================
 * HUNNY HOURS — PERSONALIZATION
 * ============================================================
 * Edit this file to change gift copy. The rest of the app reads these
 * values; do not duplicate the letter, caption, or dialogue in components.
 *
 * Letters are multiline strings. Blank lines are real paragraph breaks.
 * Keep Anna's lines exactly as casual as you want them — the app does not
 * rewrite capitalization or spelling.
 */

// ---- Names ----------------------------------------------------------------
/** Who the gift is for. */
export const RECIPIENT_NAME = 'Helen';
/** Who the gift is from. */
export const SENDER_NAME = 'Anna';
export const RECIPIENT_AGE = 19;
export const GIFT_FROM = SENDER_NAME;
export const APP_TITLE = 'hunny hours';
export const APP_SUBTITLE = "helen & anna's study spot";

// ---- Opening welcome (first visit and the birthday keepsake) --------------
/** Shown as written. Do not lowercase this title in CSS. */
export const BIRTHDAY_HEADLINE = 'WELCOME TO HUNNY HOURS!!';
export const BIRTHDAY_SUBTITLE = 'aka your own personalized study space :D';
export const BIRTHDAY_WELCOME =
  "i hope you find this a peaceful place (or tab?) you can return to!! me (and the hundred acre friends) will be vibing with you at all times hehe anyways enclosed as a part of your 19th birthday gift is 190 hunny coins (yes i know i'm very creative) and a birthday cupcake for your desk <3";
export const BIRTHDAY_GIFT_LABEL = 'open your birthday gift';
export const BIRTHDAY_ENTER = 'enter hunny hours';
export const KEEPSAKE_LABEL = 'birthday keepsake';

// ---- Main birthday letter (opens from the friendship frame) --------------
export const FRIENDSHIP_LETTER_TITLE = 'HAPPY BIRTHDAY!!!';

export const FRIENDSHIP_LETTER = `hi helen,

i'll keep it short and sweet here, but HAPPY HAPPY BIRTHDAY!! i hope you have the best day (and year) ever, i can't believe you're 19?!?! no matter how many miles apart we are, i hope you know i'm always thinking of you and always here for you. WE will make the meetup (at each others respective colleges) happen at some point, but for now, i hope you enjoy my attempt at making you never feel alone w/ the help of winnie the pooh & friends :)

sincerely,
anna`;

// ---- Hidden envelope note -------------------------------------------------
export const ENVELOPE_TITLE = 'SUPER hidden note';

export const ENVELOPE_NOTE = `hi! congrats on finding me (the super duper hidden envelope note). your reward is...a second letter (spot the puns hehe)

hell-en yeah, it's your birthday! i hope your day is full of cakes and candles and joy and happiness and laughter! helen back and enjoy the cake, you highkey popped off this past year, and i can't wait to celebrate with you in sd. after all, you know what they call a birthday party for helen...a helen-good time! anyways, you're one in a helen and i genuinely love you to the moon and back. see you soon :)`;

// ---- Photo frame ----------------------------------------------------------
export const PHOTO_CAPTION = 'study buddies, even from miles away ♡';

// ---- Anna -----------------------------------------------------------------
export const ANNA_DISPLAY_NAME = 'anna';
export const ANNA_DESCRIPTION =
  'your loudest study buddy — enthusiastic, a little unhinged, and always in your corner.';

/**
 * Anna's exact cheers. She sounds like a college friend, not a gentle
 * storybook narrator. Edit wording only in this list.
 */
export const ANNA_LINES = [
  'yOU GOT THIS!!!',
  'gooooooo helennnnnn',
  'lock tf in gang (affectionate) (kindly)',
  'gogoogogogoogogo',
  'oh em gee the way ur locked like wifedat',
  "me when she's locked #fineshyt",
  'you made it outta cca..you def got ts bro',
  'RAHHHHHHHHHHH',
] as const;

const [youGotThis, goHelen, lockIn, gogo, lockedIn, fineshyt, madeItOut, rah] =
  ANNA_LINES;

/**
 * Which cheers belong to which moment. Clicking her can say any of them.
 * The app shuffles within the list and will not repeat the same line twice
 * in a row.
 */
export const ANNA_DIALOGUE = {
  greeting: [goHelen, youGotThis, madeItOut],
  focusStart: [youGotThis, lockIn, gogo, goHelen],
  duringFocus: [lockedIn, fineshyt, gogo, lockIn],
  break: [youGotThis, goHelen, rah],
  sessionComplete: [rah, madeItOut, youGotThis, goHelen],
  returnVisit: [goHelen, youGotThis, madeItOut],
  lateNight: [lockIn, youGotThis, goHelen],
  clicked: ANNA_LINES,
  milestone: [rah, madeItOut, youGotThis, lockedIn],
} as const;

// ---- Other companions (gentle, unchanged personalities) -------------------
export const COMPANION_DIALOGUE = {
  pooh: {
    greeting: ['oh, hello. is it a hunny kind of day?', 'i brought snacks. mostly emotional ones.'],
    focusStart: ['thinking is hard work. i believe in you.', 'a little focus, then a little hunny.'],
    duringFocus: ['still thinking… still proud.', 'humming quietly so i don’t distract you.'],
    break: ['break time! perhaps a small something sweet?', 'even bears rest between thoughts.'],
    sessionComplete: ['you did it! that deserves a smile.', 'another jar of effort filled.'],
    returnVisit: ['you returned! my favorite plot twist.', 'the cottage feels righter with you in it.'],
    lateNight: ['the moon is out. so are we, apparently.', 'late nights need soft edges.'],
    clicked: ['oh bother — i mean, oh hello!', 'were you looking for hunny? or courage? both ok.'],
    milestone: ['a milestone! i shall celebrate by sitting proudly.', 'you’ve come far, friend.'],
  },
  piglet: {
    greeting: ['o-oh! hello. i saved you a quiet corner.', 'it’s nice when someone arrives gently.'],
    focusStart: ['we can be brave together for a little while.', 'i’ll keep watch. you keep studying.'],
    duringFocus: ['still here… very quietly.', 'you’re braver than you feel right now.'],
    break: ['a tiny break can be a big kindness.', 'shall we breathe? just a little?'],
    sessionComplete: ['you finished! i knew you could — almost.', 'that was wonderful. truly.'],
    returnVisit: ['you came back! i practiced being less startled.', 'welcome. the room is less scary with you.'],
    lateNight: ['night feels big, but we are small and together.', 'if it’s too late, resting is also brave.'],
    clicked: ['eep—! oh. it’s only you. good.', 'hi. i was just… being nearby.'],
    milestone: ['a milestone! my knees are only a little wobbly from joy.', 'you did a big thing. soft cheers.'],
  },
  eeyore: {
    greeting: ['oh. hello. didn’t expect company. it’s fine.', 'the room’s still here. so am i. somehow.'],
    focusStart: ['might as well start. or not. but starting’s alright.', 'i’ll sit. you focus. that’s the deal.'],
    duringFocus: ['still going. impressive, really.', 'i won’t say much. silence is free.'],
    break: ['a break. even thistles need rain.', 'rest if you want. i’ll be… around.'],
    sessionComplete: ['you finished. that’s more than most days.', 'well. that happened. good.'],
    returnVisit: ['you’re back. the gloom missed you, apparently.', 'didn’t think you’d return. glad you did.'],
    lateNight: ['late. the sad hours. or the quiet ones.', 'stars are out. they don’t ask much of us.'],
    clicked: ['yes? i’m still here. surprisingly.', 'careful. i might smile. briefly.'],
    milestone: ['a streak. who knew persistence looked like this.', 'milestone. i’ll try to look impressed.'],
  },
  tigger: {
    greeting: ['hellooooo! ready to bounce into a session?', 'tiggerific timing — you showed up!'],
    focusStart: ['focus mode: activated! (quietly, i promise.)', 'let’s pounce on that to-do list!'],
    duringFocus: ['still bouncing on the inside!', 'you’re on a roll — keep that spring!'],
    break: ['break bounce! stretch those paws!', 'whee—wait, indoor voice. stretch time!'],
    sessionComplete: ['session complete! what a bounce!', 'you did it! confetti in my heart!'],
    returnVisit: ['you’re baaack! best plot twist!', 'the room got bouncier the second you arrived.'],
    lateNight: ['night owl bounce? okay, but soft landings.', 'moonlight + focus = secret tigger power.'],
    clicked: ['boing! you found me!', 'need a pep talk? you’re wonderful!'],
    milestone: ['milestone! someone get the party hats!', 'streaks are just bounce-lines in disguise.'],
  },
} as const;

// ---- Milestones (focus sessions completed) --------------------------------
export const MILESTONES = [
  { sessions: 1, message: 'first session complete — the cottage noticed.' },
  { sessions: 3, message: 'three sessions. a tiny rhythm is forming.' },
  { sessions: 5, message: 'five sessions. you’re tending something real.' },
  { sessions: 10, message: 'ten sessions. hunny jars stacking up.' },
  { sessions: 19, message: 'nineteen sessions — a birthday echo. soft applause.' },
  { sessions: 25, message: 'twenty-five. that’s a whole garden of focus.' },
  { sessions: 50, message: 'fifty sessions. legendary cottage energy.' },
] as const;

// ---- Soft jokes / idle lines ----------------------------------------------
export const SOFT_JOKES = [
  'why did the textbook blush? because it saw you studying so hard.',
  'pooh says the best ideas arrive after a snack and a stretch.',
  'productivity tip: befriend your timer. name it something kind.',
  'if focus were hunny, you’d already have a full pot.',
] as const;

// ---- Palette hints (CSS variables also live in styles; these document intent)
export const COLOR_NOTES = {
  cream: '#f6f0e4',
  parchment: '#efe6d6',
  honey: '#e6b84d',
  sage: '#9aae90',
  dustyPink: '#d4a5a5',
  warmWood: '#8b6914',
  woodDark: '#5c4030',
  lavender: '#b8a9c9',
  ink: '#3d3429',
} as const;

// ---- Shop blurbs (edit wording only here) ---------------------------------
export const SHOP_DESCRIPTIONS = {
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
} as const;

// ---- Economy defaults -----------------------------------------------------
export const STARTING_COINS = 190;
export const COINS_PER_FOCUS_MINUTE = 1;
export const DAILY_GOAL_MINUTES = 25;
export const DAILY_GOAL_BONUS = 19;
