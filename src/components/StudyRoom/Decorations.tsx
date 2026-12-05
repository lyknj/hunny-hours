/** Equipped shop items rendered into the room scene */

interface Props {
  equipped: string[];
  onPhotoClick: () => void;
  onEnvelopeClick: () => void;
}

export function Decorations({ equipped, onPhotoClick, onEnvelopeClick }: Props) {
  const has = (id: string) => equipped.includes(id);

  return (
    <g className="decorations">
      {has('fairy-lights') && (
        <g className="deco-fairy-lights" aria-hidden>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <g key={i} transform={`translate(${120 + i * 70}, 78)`}>
              <line x1="0" y1="-12" x2="0" y2="0" stroke="#c4a574" strokeWidth="1" />
              <circle className="fairy-bulb" cx="0" cy="4" r="5" fill="#f5e6a8" opacity="0.9" />
            </g>
          ))}
          <path
            d="M120 66 Q 260 80 400 66 Q 540 52 680 70"
            fill="none"
            stroke="#c4a574"
            strokeWidth="1.5"
          />
        </g>
      )}

      {has('pressed-flower') && (
        <g transform="translate(620, 140)">
          <rect x="0" y="0" width="54" height="64" rx="3" fill="#f3ead8" stroke="#8b6914" strokeWidth="2" />
          <circle cx="27" cy="28" r="12" fill="#d4a5a5" opacity="0.7" />
          <circle cx="27" cy="28" r="5" fill="#e6b84d" />
          <path d="M27 40 Q 20 50 24 56 M27 40 Q 34 50 30 56" stroke="#9aae90" fill="none" strokeWidth="2" />
        </g>
      )}

      {has('friendship-photo') && (
        <g
          className="deco-photo clickable-deco"
          transform="translate(700, 145)"
          onClick={onPhotoClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onPhotoClick();
          }}
        >
          <title>friendship photo frame</title>
          <rect x="0" y="0" width="70" height="82" rx="4" fill="#5c4030" />
          <rect x="6" y="6" width="58" height="58" fill="#c9b8a0" />
          <circle cx="28" cy="30" r="10" fill="#d4a5a5" />
          <circle cx="48" cy="32" r="9" fill="#b8a9c9" />
          <ellipse cx="35" cy="52" rx="18" ry="8" fill="#9aae90" opacity="0.8" />
          <text x="35" y="76" textAnchor="middle" fontSize="7" fill="#f6f0e4" fontFamily="Georgia, serif">
            us
          </text>
        </g>
      )}

      {has('window-plant') && (
        <g transform="translate(455, 155)" className="deco-hanging-plant">
          <line x1="20" y1="0" x2="20" y2="18" stroke="#5c4030" strokeWidth="2" />
          <ellipse cx="20" cy="28" rx="22" ry="12" fill="#6d8a62" />
          <path
            className="plant-sway"
            d="M8 30 Q 0 50 10 70 M20 32 Q 18 55 22 75 M32 30 Q 40 52 30 72"
            stroke="#7f9a72"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Desk items */}
      <g transform="translate(280, 390)">
        {has('sunflower-vase') && (
          <g transform="translate(0, 0)">
            <path d="M18 40 L12 70 L28 70 Z" fill="#9aae90" />
            <circle cx="18" cy="28" r="14" fill="#e6b84d" />
            <circle cx="18" cy="28" r="7" fill="#5c4030" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx={18 + Math.cos((deg * Math.PI) / 180) * 16}
                cy={28 + Math.sin((deg * Math.PI) / 180) * 16}
                rx="5"
                ry="8"
                fill="#f0c94d"
                transform={`rotate(${deg} ${18 + Math.cos((deg * Math.PI) / 180) * 16} ${28 + Math.sin((deg * Math.PI) / 180) * 16})`}
              />
            ))}
          </g>
        )}

        {has('cactus') && (
          <g transform="translate(55, 20)">
            <rect x="8" y="30" width="20" height="18" rx="2" fill="#c9a88a" />
            <rect x="12" y="8" width="12" height="28" rx="6" fill="#7f9a72" />
            <rect x="2" y="14" width="10" height="8" rx="4" fill="#7f9a72" />
            <rect x="22" y="18" width="8" height="7" rx="3" fill="#7f9a72" />
          </g>
        )}

        {has('honey-pot') && (
          <g transform="translate(100, 28)">
            <ellipse cx="18" cy="38" rx="16" ry="8" fill="#c4a035" />
            <path d="M4 38 Q 4 10 18 8 Q 32 10 32 38" fill="#e6b84d" />
            <ellipse cx="18" cy="10" rx="10" ry="4" fill="#f0d878" />
            <path d="M22 4 Q 30 -4 28 8" fill="#e6b84d" opacity="0.7" />
          </g>
        )}

        {has('stacked-books') && (
          <g transform="translate(150, 35)">
            <rect x="0" y="28" width="48" height="10" rx="1" fill="#b8a9c9" />
            <rect x="4" y="18" width="44" height="10" rx="1" fill="#d4a5a5" />
            <rect x="2" y="8" width="46" height="10" rx="1" fill="#8b6914" />
          </g>
        )}

        {has('strawberry-mug') && (
          <g transform="translate(210, 25)" className="deco-mug">
            <path d="M8 20 h28 v28 q0 8 -14 8 q-14 0 -14 -8 z" fill="#f2d6d6" />
            <path d="M36 28 q12 0 12 12 q0 12 -12 12" fill="none" stroke="#f2d6d6" strokeWidth="5" />
            <ellipse cx="22" cy="20" rx="14" ry="5" fill="#efe6d6" />
            <g className="steam">
              <path d="M14 12 q 2 -6 0 -10" fill="none" stroke="#efe6d6" strokeWidth="2" opacity="0.7" />
              <path d="M22 10 q 2 -7 0 -12" fill="none" stroke="#efe6d6" strokeWidth="2" opacity="0.55" />
              <path d="M30 12 q 2 -5 0 -9" fill="none" stroke="#efe6d6" strokeWidth="2" opacity="0.65" />
            </g>
            <circle cx="16" cy="36" r="3" fill="#c45c5c" />
            <circle cx="26" cy="40" r="2.5" fill="#c45c5c" />
          </g>
        )}

        {has('mushroom-lamp') && (
          <g transform="translate(270, 5)" className="deco-mushroom-lamp">
            <rect x="18" y="40" width="10" height="28" rx="3" fill="#efe6d6" />
            <ellipse className="lamp-glow" cx="23" cy="36" rx="28" ry="18" fill="#f5e6a8" opacity="0.35" />
            <path d="M0 40 Q 23 0 46 40 Z" fill="#d4a5a5" />
            <circle cx="14" cy="28" r="3" fill="#f6f0e4" opacity="0.8" />
            <circle cx="28" cy="22" r="4" fill="#f6f0e4" opacity="0.8" />
          </g>
        )}

        {has('tea-tray') && (
          <g transform="translate(340, 40)">
            <ellipse cx="30" cy="28" rx="32" ry="10" fill="#8b6914" />
            <circle cx="18" cy="22" r="8" fill="#efe6d6" stroke="#b8a9c9" strokeWidth="2" />
            <circle cx="40" cy="24" r="7" fill="#efe6d6" stroke="#9aae90" strokeWidth="2" />
          </g>
        )}

        {has('birthday-cupcake') && (
          <g transform="translate(420, 18)" className="deco-cupcake">
            <path d="M10 40 h28 l-4 20 h-20 z" fill="#d4a5a5" />
            <ellipse cx="24" cy="40" rx="16" ry="8" fill="#f6e8ef" />
            <path d="M24 18 v14" stroke="#e6b84d" strokeWidth="2" />
            <circle className="flame" cx="24" cy="14" r="4" fill="#f0a040" />
            <circle cx="24" cy="12" r="2" fill="#f5e6a8" />
          </g>
        )}
      </g>

      {has('plush-bear') && (
        <g transform="translate(140, 430)">
          <circle cx="24" cy="20" r="14" fill="#c4a574" />
          <circle cx="12" cy="10" r="6" fill="#c4a574" />
          <circle cx="36" cy="10" r="6" fill="#c4a574" />
          <circle cx="19" cy="18" r="2" fill="#3d3429" />
          <circle cx="29" cy="18" r="2" fill="#3d3429" />
          <ellipse cx="24" cy="24" rx="3" ry="2" fill="#5c4030" />
          <ellipse cx="24" cy="48" rx="18" ry="16" fill="#c4a574" />
        </g>
      )}

      {has('cozy-blanket') && (
        <g transform="translate(520, 400)">
          <path
            d="M0 20 Q 40 0 80 25 L 75 70 Q 40 55 5 65 Z"
            fill="#b8a9c9"
            opacity="0.85"
          />
          <path
            d="M10 30 Q 40 18 70 35"
            fill="none"
            stroke="#9a8bb0"
            strokeWidth="2"
            opacity="0.5"
          />
        </g>
      )}

      {/* Hidden envelope near photo */}
      {has('friendship-photo') && (
        <g
          className="deco-envelope clickable-deco"
          transform="translate(760, 230)"
          onClick={onEnvelopeClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onEnvelopeClick();
          }}
        >
          <title>hidden envelope</title>
          <rect x="0" y="8" width="36" height="24" rx="2" fill="#efe6d6" stroke="#8b6914" />
          <path d="M0 8 L18 20 L36 8" fill="none" stroke="#c4a574" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
}
