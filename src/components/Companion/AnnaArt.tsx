import type { CompanionState } from '../../types/game';

const HAIR = '#161616';
const SKIN = '#f4cbb8';
const BLUSH = '#e7a090';
const SWEATER = '#e4a3a8';
const SWEATER_DEEP = '#c9848b';
const SWEATER_LIGHT = '#f6ddd9';
const INK = '#2a211c';

/**
 * Anna, drawn as one connected figure.
 * Order is load-bearing: back hair, body, face, then front hair.
 * Front hair is what keeps the scalp from looking bald.
 */
export function AnnaArt({ state }: { state: CompanionState }) {
  return (
    <g className="anna-art">
      <BackHair />
      <Body state={state} />
      <Face state={state} />
      <FrontHair />
    </g>
  );
}

function BackHair() {
  return (
    <g className="anna-back-hair">
      {/* Flat cap over the scalp, only a little wider than the face. */}
      <path
        fill={HAIR}
        d="M36 52
           C34 28 46 12 60 12
           C74 12 86 28 84 52
           Z"
      />
      <path fill={HAIR} d="M32 34 H44 L46 126 H34 Z" />
      <path fill={HAIR} d="M76 34 H88 L86 126 H74 Z" />
    </g>
  );
}

function FrontHair() {
  return (
    <g className="anna-front-hair">
      {/* Short fringe so the forehead stays hair, not a separate bar. */}
      <path fill={HAIR} d="M40 26 H80 L78 42 Q60 38 42 42 Z" />
    </g>
  );
}

function Body({ state }: { state: CompanionState }) {
  return (
    <g className="anna-body">
      <path
        d="M52 72 H68 V86 C68 92 64 94 60 94 C56 94 52 92 52 86 Z"
        fill={SKIN}
      />
      <path
        fill={SWEATER}
        d="M24 102
           C24 86 38 78 60 78
           C82 78 96 86 96 102
           L102 150
           C102 156 90 158 78 156
           H42
           C30 158 18 156 18 150 Z"
      />
      <path
        d="M22 138 Q60 148 98 138 L96 152 Q60 158 24 152 Z"
        fill={SWEATER_DEEP}
      />
      <path d="M46 82 Q60 94 74 82 Q66 90 60 90 Q54 90 46 82 Z" fill={SWEATER_LIGHT} />
      <path
        d="M34 112 H86"
        stroke={SWEATER_DEEP}
        strokeWidth="2"
        opacity="0.35"
        strokeLinecap="round"
      />
      <Arms state={state} />
    </g>
  );
}

function Arms({ state }: { state: CompanionState }) {
  if (state === 'celebrate') {
    return (
      <g className="anna-arms">
        <path
          d="M32 100 C16 84 10 64 18 48"
          fill="none"
          stroke={SWEATER}
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d="M88 100 C104 84 110 64 102 48"
          fill="none"
          stroke={SWEATER}
          strokeWidth="13"
          strokeLinecap="round"
        />
        <circle cx="16" cy="44" r="6.5" fill={SKIN} />
        <circle cx="104" cy="44" r="6.5" fill={SKIN} />
      </g>
    );
  }

  if (state === 'study') {
    return (
      <g className="anna-arms">
        <path
          d="M32 104 C40 118 48 122 54 118"
          fill="none"
          stroke={SWEATER}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M88 104 C80 118 72 122 66 118"
          fill="none"
          stroke={SWEATER}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <rect x="46" y="108" width="28" height="20" rx="2" fill="#f7f1e6" stroke="#c4a574" />
        <line x1="50" y1="114" x2="70" y2="114" stroke="#e4d3bc" strokeWidth="1.4" />
        <line x1="50" y1="119" x2="66" y2="119" stroke="#e4d3bc" strokeWidth="1.4" />
        <circle cx="48" cy="120" r="5" fill={SKIN} />
        <circle cx="72" cy="120" r="5" fill={SKIN} />
      </g>
    );
  }

  if (state === 'break') {
    return (
      <g className="anna-arms">
        <path
          d="M30 104 C18 116 16 132 24 142"
          fill="none"
          stroke={SWEATER}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="24" cy="146" r="6" fill={SKIN} />
        <path
          d="M90 100 C84 108 78 112 74 112"
          fill="none"
          stroke={SWEATER}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <g transform="translate(68, 96)">
          <path d="M4 6 h16 v14 q0 6 -8 6 q-8 0 -8 -6 z" fill="#f4d7d4" />
          <path
            d="M20 10 q8 1 8 7 q0 6 -8 7"
            fill="none"
            stroke="#f4d7d4"
            strokeWidth="2.4"
          />
          <ellipse cx="12" cy="6" rx="8" ry="2.4" fill="#f7f1e6" />
          <circle cx="8" cy="22" r="5" fill={SKIN} />
        </g>
      </g>
    );
  }

  return (
    <g className="anna-arms">
      <path
        d="M30 104 C16 116 14 132 22 144"
        fill="none"
        stroke={SWEATER}
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M90 104 C104 116 106 132 98 144"
        fill="none"
        stroke={SWEATER}
        strokeWidth="13"
        strokeLinecap="round"
      />
      <circle cx="22" cy="148" r="6.2" fill={SKIN} />
      <circle cx="98" cy="148" r="6.2" fill={SKIN} />
    </g>
  );
}

function Face({ state }: { state: CompanionState }) {
  const sleeping = state === 'sleep';
  const celebrating = state === 'celebrate';
  const studying = state === 'study';

  return (
    <g className="anna-face">
      <circle cx="60" cy="52" r="24" fill={SKIN} />
      <ellipse cx="42" cy="60" rx="6" ry="3.1" fill={BLUSH} opacity="0.55" />
      <ellipse cx="78" cy="60" rx="6" ry="3.1" fill={BLUSH} opacity="0.55" />

      {sleeping ? (
        <g>
          <path d="M48 52 Q53 56 58 52" stroke={INK} fill="none" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M62 52 Q67 56 72 52" stroke={INK} fill="none" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : celebrating ? (
        <g>
          <path d="M46 52 Q52 46 58 52" stroke={INK} fill="none" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M62 52 Q68 46 74 52" stroke={INK} fill="none" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : (
        <g className="companion-blink">
          <ellipse cx="51" cy="52" rx={studying ? 3.4 : 3.8} ry={studying ? 3.5 : 4.6} fill={INK} />
          <ellipse cx="69" cy="52" rx={studying ? 3.4 : 3.8} ry={studying ? 3.5 : 4.6} fill={INK} />
          <circle cx="52.3" cy="50.4" r="1.35" fill="#fffaf3" />
          <circle cx="70.3" cy="50.4" r="1.35" fill="#fffaf3" />
          {studying && (
            <g stroke={INK} strokeWidth="1.4" strokeLinecap="round">
              <path d="M44 46 L55 47" />
              <path d="M76 46 L65 47" />
            </g>
          )}
        </g>
      )}

      {celebrating ? (
        <path d="M52 63 Q60 71 68 63 Q60 67 52 63 Z" fill="#c46d72" />
      ) : studying ? (
        <path d="M54 64 Q60 67 66 64" stroke="#c46d72" fill="none" strokeWidth="1.5" strokeLinecap="round" />
      ) : (
        <path d="M53 63 Q60 69 67 63" stroke="#c46d72" fill="none" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </g>
  );
}
