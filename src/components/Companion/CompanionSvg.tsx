import { useEffect, useState } from 'react';
import { COMPANIONS } from '../../config/companions';
import type { CompanionId, CompanionState } from '../../types/game';

interface Props {
  id: CompanionId;
  state: CompanionState;
  secondary?: boolean;
  onClick?: () => void;
}

export function CompanionFigure({ id, state, secondary, onClick }: Props) {
  const def = COMPANIONS[id];
  const [imgOk, setImgOk] = useState(false);
  const [imgSrc, setImgSrc] = useState<string | null>(null);

  useEffect(() => {
    const key =
      state === 'break' ? 'break' : state === 'celebrate' ? 'celebrate' : 'study';
    const src = def.imagePaths[key];
    const img = new Image();
    img.onload = () => {
      setImgOk(true);
      setImgSrc(src);
    };
    img.onerror = () => {
      setImgOk(false);
      setImgSrc(null);
    };
    img.src = src;
  }, [def.imagePaths, state]);

  const className = [
    'companion',
    `companion-${id}`,
    secondary ? 'companion-secondary' : 'companion-primary',
    `is-${state}`,
  ].join(' ');

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      aria-label={`${def.name}, ${state}`}
    >
      {imgOk && imgSrc ? (
        <img src={imgSrc} alt="" className="companion-img" draggable={false} />
      ) : (
        <svg viewBox="0 0 120 160" className="companion-svg" aria-hidden>
          <CompanionArtwork id={id} accent={def.accent} state={state} />
        </svg>
      )}
      <span className="companion-name">{def.name}</span>
    </button>
  );
}

function CompanionArtwork({
  id,
  accent,
  state,
}: {
  id: CompanionId;
  accent: string;
  state: CompanionState;
}) {
  // Shared soft body + unique silhouette accents
  const eyeY = state === 'sleep' ? 58 : 56;
  return (
    <g className="companion-art">
      <ellipse className="companion-shadow" cx="60" cy="150" rx="28" ry="6" fill="#3d3429" opacity="0.15" />
      <g className="companion-breathe">
        {id === 'pooh' && (
          <>
            <ellipse cx="60" cy="100" rx="36" ry="34" fill={accent} />
            <circle cx="60" cy="55" r="28" fill={accent} />
            <ellipse cx="60" cy="105" rx="18" ry="14" fill="#f6f0e4" opacity="0.85" />
            <circle cx="38" cy="40" r="10" fill={accent} />
            <circle cx="82" cy="40" r="10" fill={accent} />
            <ellipse cx="60" cy="62" rx="8" ry="6" fill="#5c4030" />
          </>
        )}
        {id === 'piglet' && (
          <>
            <ellipse cx="60" cy="105" rx="28" ry="32" fill={accent} />
            <circle cx="60" cy="58" r="24" fill={accent} />
            <ellipse cx="60" cy="66" rx="10" ry="7" fill="#f6c0c0" />
            <circle cx="48" cy="38" r="7" fill={accent} />
            <circle cx="72" cy="38" r="7" fill={accent} />
            <path d="M40 90 Q 60 100 80 90" stroke="#e8a0a0" fill="none" strokeWidth="3" />
          </>
        )}
        {id === 'eeyore' && (
          <>
            <ellipse cx="60" cy="108" rx="32" ry="30" fill={accent} />
            <circle cx="60" cy="58" r="26" fill={accent} />
            <path d="M40 40 L28 18" stroke={accent} strokeWidth="8" strokeLinecap="round" />
            <path d="M80 40 L95 22" stroke={accent} strokeWidth="8" strokeLinecap="round" />
            <path d="M88 100 Q 110 120 95 140" stroke={accent} strokeWidth="10" fill="none" strokeLinecap="round" />
            <ellipse cx="60" cy="70" rx="6" ry="4" fill="#4a5560" />
          </>
        )}
        {id === 'tigger' && (
          <>
            <ellipse cx="60" cy="105" rx="30" ry="34" fill={accent} />
            <circle cx="60" cy="55" r="26" fill={accent} />
            <path d="M35 90 h50 M35 105 h50 M40 120 h40" stroke="#5c4030" strokeWidth="3" />
            <path d="M40 40 L30 18 L45 35" fill={accent} />
            <path d="M80 40 L90 18 L75 35" fill={accent} />
            <path d="M85 100 Q 115 90 100 140" stroke={accent} strokeWidth="9" fill="none" />
            <ellipse cx="60" cy="64" rx="7" ry="5" fill="#3d3429" />
          </>
        )}
        {id === 'anna' && (
          <>
            <ellipse cx="60" cy="112" rx="30" ry="36" fill="#c4b09a" />
            <path d="M30 100 Q 60 130 90 100 L85 150 L35 150 Z" fill="#7a8f9e" />
            <circle cx="60" cy="52" r="26" fill="#e8c4b0" />
            <path d="M34 48 Q 60 10 86 48" fill="#3d3429" />
            <path d="M28 55 Q 20 80 40 95" fill="#3d3429" />
            <path d="M92 55 Q 100 80 80 95" fill="#3d3429" />
            <path d="M40 95 Q 60 110 80 95" fill="#d4a5a5" opacity="0.7" />
            <ellipse cx="60" cy="62" rx="4" ry="3" fill="#c48b7a" />
          </>
        )}

        {/* Eyes / blink */}
        {state === 'sleep' ? (
          <>
            <path d="M48 58 Q 52 62 56 58" stroke="#3d3429" fill="none" strokeWidth="2" />
            <path d="M64 58 Q 68 62 72 58" stroke="#3d3429" fill="none" strokeWidth="2" />
          </>
        ) : (
          <g className="companion-blink">
            <circle cx="50" cy={eyeY} r="3" fill="#3d3429" />
            <circle cx="70" cy={eyeY} r="3" fill="#3d3429" />
            <circle cx="51" cy={eyeY - 1} r="1" fill="#f6f0e4" />
            <circle cx="71" cy={eyeY - 1} r="1" fill="#f6f0e4" />
          </g>
        )}

        {state === 'celebrate' && (
          <g className="celebrate-spark">
            <circle cx="20" cy="30" r="3" fill="#e6b84d" />
            <circle cx="100" cy="40" r="2.5" fill="#d4a5a5" />
            <circle cx="90" cy="20" r="2" fill="#b8a9c9" />
          </g>
        )}
      </g>
    </g>
  );
}
