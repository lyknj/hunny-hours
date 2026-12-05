/**
 * ============================================================
 * HUNNY HOURS — PERSONALIZATION (edit this file only)
 * ============================================================
 * All gift-specific names, messages, dialogue, and keepsakes live here.
 * Change these values before gifting; the rest of the app reads from this file.
 */

// ---- Names & titles -------------------------------------------------------
export const RECIPIENT_NAME = 'helen';
export const RECIPIENT_AGE = 19;
export const GIFT_FROM = 'your friends';
export const APP_TITLE = 'hunny hours';
export const APP_SUBTITLE = 'a soft place to study, together';

// ---- Birthday intro (all UI text is lowercase by design) ------------------
export const BIRTHDAY_HEADLINE = 'happy 19th birthday, helen!';
export const BIRTHDAY_WELCOME =
  'welcome to hunny hours — a little study nest made just for you. take a breath, open your gift, and settle in with anna and the hundred acre friends.';
export const BIRTHDAY_GIFT_LABEL = 'open your birthday gift';
export const BIRTHDAY_GIFT_REVEAL =
  'inside: 190 hunny coins, a birthday cupcake for your desk, and a room that waits for you. no rush — just soft light and warm company.';
export const BIRTHDAY_ENTER = 'enter hunny hours';
export const KEEPSAKE_LABEL = 'birthday keepsake';

// ---- Friendship letter (clickable photo frame / keepsake) -----------------
export const FRIENDSHIP_LETTER_TITLE = 'a note for helen';
export const FRIENDSHIP_LETTER = `dear helen,

nineteen looks good on you — curious, kind, and already building a life that feels like yours.

this little room is a reminder that focus can be gentle. that rest belongs in the same day as work. that you don't have to do any of it alone.

anna will keep you company. so will we, in our own ways.

happy birthday. we love you.

— your people`;

export const ENVELOPE_TEASER = 'a hidden note, just for you';
export const ENVELOPE_NOTE = `p.s. if the days feel heavy, come back here. the kettle is always warm, the rain is optional, and somebody is glad you showed up.`;

// ---- Photo frame ----------------------------------------------------------
export const PHOTO_CAPTION = 'us, somewhere soft';
/** Optional: place an image at /public/assets/decorations/friendship-photo.png */
export const PHOTO_PATH = '/assets/decorations/friendship-photo.png';

// ---- Anna (optional art: /public/assets/companions/anna-{study,break,celebrate}.png)
export const ANNA_DISPLAY_NAME = 'anna';
export const ANNA_DESCRIPTION =
  'a quiet study companion with a soft sweater and kinder eyes than any textbook. she sits nearby when you focus, and she never rushes you.';

export const ANNA_DIALOGUE = {
  greeting: [
    'hey helen. the desk is clear whenever you are.',
    'welcome back. i saved you the good chair.',
    'soft light today. good weather for a little focus.',
  ],
  focusStart: [
    'okay — twenty-five gentle minutes. i’ll be right here.',
    'let’s begin. one page at a time is still progress.',
    'timer’s on. breathe in, then begin.',
  ],
  duringFocus: [
    'you’re doing fine. keep going.',
    'i like the quiet with you.',
    'still here. still proud.',
  ],
  break: [
    'break time. stretch your shoulders for me?',
    'tea moment. the world can wait five minutes.',
    'you earned this pause. take it fully.',
  ],
  sessionComplete: [
    'session done. that was real work.',
    'another hunny hour in the jar. nice.',
    'look at you — finished and still soft.',
  ],
  returnVisit: [
    'you came back. that means something.',
    'the room missed you a little.',
    'hey again. want to pick up where we left off?',
  ],
  lateNight: [
    'it’s late. be kind to your eyes.',
    'midnight study has a magic — and a bedtime.',
    'i’ll stay up with you, but only if you promise rest after.',
  ],
  clicked: [
    'hm? oh — hi.',
    'yes? i’m listening.',
    'need a nudge? you’ve got this.',
  ],
  milestone: [
    'that streak looks lovely on you.',
    'milestone unlocked. soft applause from the cottage.',
    'you’re building a habit that loves you back.',
  ],
} as const;

// ---- Other companions -----------------------------------------------------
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

// ---- Economy defaults -----------------------------------------------------
export const STARTING_COINS = 190;
export const COINS_PER_FOCUS_MINUTE = 1;
export const DAILY_GOAL_MINUTES = 25;
export const DAILY_GOAL_BONUS = 19;
