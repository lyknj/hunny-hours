import type { ReactNode } from 'react';
import type { EnvironmentId } from '../../types/game';
import { Decorations } from './Decorations';

interface Props {
  environment: EnvironmentId;
  equipped: string[];
  focusActive: boolean;
  onPhotoClick: () => void;
  onEnvelopeClick: () => void;
  children?: ReactNode;
}

export function StudyRoom({
  environment,
  equipped,
  focusActive,
  onPhotoClick,
  onEnvelopeClick,
  children,
}: Props) {
  return (
    <div className={`study-room env-${environment} ${focusActive ? 'is-focus' : ''}`}>
      <svg
        className="room-svg room-back"
        viewBox="0 0 900 560"
        role="img"
        aria-label={`${environment} study room`}
      >
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" className="wall-stop-top" />
            <stop offset="100%" className="wall-stop-bottom" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4a574" />
            <stop offset="100%" stopColor="#8b6914" />
          </linearGradient>
          <radialGradient id="lampGlow" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#f5e6a8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f5e6a8" stopOpacity="0" />
          </radialGradient>
          <clipPath id="windowClip">
            <rect x="300" y="90" width="220" height="160" rx="4" />
          </clipPath>
        </defs>

        {/* Walls */}
        <rect x="0" y="0" width="900" height="400" fill="url(#wallGrad)" />
        {/* Floor */}
        <path
          className="room-floor"
          d="M0 400 L900 400 L900 560 L0 560 Z"
          fill="url(#floorGrad)"
        />
        <g className="floor-lines" opacity="0.15">
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1={410 + i * 12}
              x2="900"
              y2={405 + i * 12}
              stroke="#5c4030"
              strokeWidth="1"
            />
          ))}
        </g>
        {/* Environment atmosphere wash */}
        <rect
          className="env-wash"
          x="0"
          y="0"
          width="900"
          height="560"
          pointerEvents="none"
        />

        {/* Back wall trim */}
        <rect x="0" y="392" width="900" height="10" fill="#5c4030" opacity="0.35" />

        {/* Window */}
        <g className="room-window">
          <rect x="290" y="80" width="240" height="180" rx="6" fill="#5c4030" />
          <g clipPath="url(#windowClip)">
            <rect className="sky" x="300" y="90" width="220" height="160" />
            {environment === 'midnight' && (
              <g className="stars">
                {[
                  [320, 110],
                  [360, 130],
                  [400, 105],
                  [450, 140],
                  [480, 115],
                  [420, 155],
                  [340, 160],
                ].map(([x, y], i) => (
                  <circle
                    key={i}
                    className="star"
                    cx={x}
                    cy={y}
                    r={i % 2 ? 1.5 : 2.2}
                    fill="#f6f0e4"
                  />
                ))}
              </g>
            )}
            {environment === 'rainy' && (
              <g className="rain-layer">
                {Array.from({ length: 18 }).map((_, i) => (
                  <line
                    key={i}
                    className="raindrop"
                    x1={310 + i * 12}
                    y1={95}
                    x2={305 + i * 12}
                    y2={240}
                    stroke="#a8c0d0"
                    strokeWidth="1.5"
                    opacity="0.55"
                    style={{ animationDelay: `${(i % 5) * 0.2}s` }}
                  />
                ))}
              </g>
            )}
            {environment === 'cottage' && (
              <g>
                <ellipse cx="480" cy="150" rx="40" ry="20" fill="#f5e6a8" opacity="0.5" />
                <path
                  d="M300 200 Q 360 170 420 200 Q 480 230 520 190 L520 250 L300 250 Z"
                  fill="#9aae90"
                  opacity="0.45"
                />
              </g>
            )}
            {/* Curtains */}
            <path
              className="curtain curtain-left"
              d="M300 90 Q 330 170 305 250 L300 250 Z"
              fill="#d4a5a5"
              opacity="0.75"
            />
            <path
              className="curtain curtain-right"
              d="M520 90 Q 490 170 515 250 L520 250 Z"
              fill="#d4a5a5"
              opacity="0.75"
            />
          </g>
          <line x1="410" y1="90" x2="410" y2="250" stroke="#5c4030" strokeWidth="4" />
          <line x1="300" y1="170" x2="520" y2="170" stroke="#5c4030" strokeWidth="4" />
        </g>

        {/* Bookshelf */}
        <g className="bookshelf">
          <rect x="40" y="120" width="160" height="260" fill="#6b4f2e" />
          <rect x="48" y="128" width="144" height="70" fill="#efe6d6" opacity="0.25" />
          <rect x="48" y="210" width="144" height="70" fill="#efe6d6" opacity="0.25" />
          <rect x="48" y="292" width="144" height="70" fill="#efe6d6" opacity="0.25" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={55 + i * 26}
              y={145}
              width="20"
              height="48"
              fill={['#b8a9c9', '#d4a5a5', '#9aae90', '#e6b84d', '#7a8f9e'][i]}
            />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={`b2-${i}`}
              x={60 + i * 30}
              y={225}
              width="24"
              height="48"
              fill={['#8b6914', '#c45c5c', '#6d8a62', '#b8a9c9'][i]}
            />
          ))}
        </g>

        {/* Chair sits behind the desk. Legs continue under the apron. */}
        <g className="chair" transform="translate(392, 358)">
          <rect x="22" y="88" width="12" height="78" rx="2" fill="#5c4030" />
          <rect x="72" y="88" width="12" height="78" rx="2" fill="#5c4030" />
          <rect x="14" y="74" width="80" height="16" rx="4" fill="#6b4f2e" />
          <rect x="20" y="6" width="68" height="76" rx="8" fill="#8b6914" />
          <rect x="28" y="16" width="52" height="50" rx="6" fill="#a07828" opacity="0.45" />
        </g>

        <Decorations
          layer="back"
          equipped={equipped}
          onPhotoClick={onPhotoClick}
          onEnvelopeClick={onEnvelopeClick}
        />

        {/* Dust motes */}
        <g className="dust-motes" aria-hidden>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              className="dust"
              cx={200 + i * 100}
              cy={180 + (i % 3) * 40}
              r="1.5"
              fill="#f6f0e4"
              style={{ animationDelay: `${i * 0.7}s` }}
            />
          ))}
        </g>

      </svg>

      {children}

      <svg className="room-svg room-front" viewBox="0 0 900 560" aria-hidden>
        <g className="desk">
          <rect x="250" y="446" width="420" height="14" rx="3" fill="#a07828" />
          <rect x="250" y="456" width="420" height="12" fill="#8b6914" />
          <rect x="258" y="468" width="404" height="34" rx="2" fill="#6b4f2e" />
          <rect x="258" y="468" width="404" height="4" fill="#8b6914" opacity="0.4" />
          <rect x="270" y="500" width="18" height="52" fill="#5c4030" />
          <rect x="632" y="500" width="18" height="52" fill="#5c4030" />
          <rect x="286" y="418" width="72" height="28" rx="2" fill="#f6f0e4" stroke="#c4a574" />
          <line x1="294" y1="426" x2="348" y2="426" stroke="#d4c4a8" />
          <line x1="294" y1="432" x2="340" y2="432" stroke="#d4c4a8" />
          <line x1="294" y1="438" x2="334" y2="438" stroke="#d4c4a8" />
        </g>

        <g className="desk-lamp" transform="translate(600, 352)">
          <rect x="40" y="94" width="24" height="8" rx="2" fill="#5c4030" />
          <path d="M52 94 Q 52 44 20 34" fill="none" stroke="#5c4030" strokeWidth="4" />
          <path d="M0 39 L40 24 L35 49 Z" fill="#e6b84d" />
          <ellipse className="lamp-pool" cx="18" cy="86" rx="64" ry="28" fill="url(#lampGlow)" />
        </g>

        <Decorations
          layer="front"
          equipped={equipped}
          onPhotoClick={onPhotoClick}
          onEnvelopeClick={onEnvelopeClick}
        />

        {focusActive && (
          <rect
            x="0"
            y="0"
            width="900"
            height="560"
            fill="#3d3429"
            opacity="0.08"
            pointerEvents="none"
          />
        )}
      </svg>
    </div>
  );
}
