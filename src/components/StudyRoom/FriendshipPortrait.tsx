/**
 * Square friendship portrait drawn in the same flat style as the room.
 * Used small inside the frame and large when the frame is opened.
 */
export function FriendshipPortraitArt() {
  return (
    <g>
      <rect width="140" height="140" fill="#f6dec4" />
      <circle cx="114" cy="26" r="18" fill="#f6d48a" opacity="0.85" />
      <circle cx="24" cy="122" r="22" fill="#f0c4c4" opacity="0.35" />
      <path
        d="M62 22c0-6 9-9 13-3 4-6 13-3 13 3 0 8-13 16-13 16S62 30 62 22z"
        fill="#e58b96"
      />

      {/* Left girl: long hair, pink sweater, leaning in. */}
      <g transform="rotate(7 46 86)">
        <path
          fill="#2a211c"
          d="M22 70c-2-26 14-42 34-40 12 1 22 10 24 24-8 2-18 12-20 24-8 4-22 6-32 2-4-4-6-6-6-10z"
        />
        <path fill="#2a211c" d="M18 78c-8 20-2 42 12 52-2-16 0-34 4-48-6-2-12-4-16-4z" />
        <path fill="#2a211c" d="M70 82c8 16 4 36-8 48 2-16 0-32 4-44 2-2 4-4 4-4z" />
        <path fill="#e7a3a8" d="M24 98c2-16 18-24 36-18 10 3 16 12 14 24l-2 26H26z" />
        <circle cx="46" cy="74" r="18" fill="#f4cbb8" />
        <path
          fill="#2a211c"
          d="M30 68c2-16 12-24 20-22 10-1 16 8 18 18-6 0-10 6-16 4-6 2-12-2-16 0-2 0-6 0-6 0z"
        />
        <path
          d="M32 70c-2 10 0 20 4 28"
          stroke="#2a211c"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M36 74 q4-4 8 0" stroke="#2a211c" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        <path d="M50 74 q4-4 8 0" stroke="#2a211c" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        <ellipse cx="34" cy="80" rx="4" ry="2.2" fill="#e7a090" opacity="0.6" />
        <ellipse cx="58" cy="80" rx="4" ry="2.2" fill="#e7a090" opacity="0.6" />
        <path d="M40 86 q6 5 12 0" stroke="#c46d72" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>

      {/* Right girl: bun and a shorter face-frame, lavender sweater. */}
      <g transform="rotate(-6 96 88)">
        <ellipse cx="96" cy="70" rx="22" ry="24" fill="#2a211c" />
        <circle cx="96" cy="44" r="9" fill="#2a211c" />
        <path fill="#3d2e28" d="M90 40c2-6 10-8 14-2-4 1-8 4-10 8-2-2-4-4-4-6z" />
        <path fill="#c9b6d4" d="M76 100c2-14 14-22 30-18 10 3 16 12 12 24l-2 24H78z" />
        <circle cx="96" cy="74" r="17" fill="#f6d0be" />
        <path
          fill="#2a211c"
          d="M80 66c2-12 10-18 16-16 8 0 14 8 16 16-6 1-8 6-14 4-4 2-10-2-14 0-2 0-4-2-4-4z"
        />
        <path
          d="M82 68c-2 8 0 16 3 24"
          stroke="#2a211c"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M108 68c2 8 0 16-2 24"
          stroke="#2a211c"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M88 74 q4-4 7 0" stroke="#2a211c" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        <path d="M100 74 q4-4 7 0" stroke="#2a211c" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        <ellipse cx="86" cy="80" rx="3.6" ry="2" fill="#e7a090" opacity="0.6" />
        <ellipse cx="106" cy="80" rx="3.6" ry="2" fill="#e7a090" opacity="0.6" />
        <path d="M90 86 q6 5 12 0" stroke="#c46d72" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}
