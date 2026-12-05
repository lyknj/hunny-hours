/**
 * Notebook doodle of two girls. Used inside the frame and when it is opened.
 * Keep this line art simple so it still reads at a small size.
 */
const INK = '#3d3429';

export function FriendshipPortraitArt() {
  return (
    <g>
      <rect width="140" height="140" fill="#f6dec4" />
      <path
        d="M63 44c0-5 7-8 9-2 2-6 9-3 9 2 0 6-9 11-9 11s-9-5-9-11z"
        fill="#e07a86"
      />
      <StickGirl cx={44} lean={16} />
      <StickGirl cx={96} lean={-16} />
    </g>
  );
}

function StickGirl({ cx, lean }: { cx: number; lean: number }) {
  return (
    <g stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${cx} 64 V92`} />
      <path d={`M${cx} 74 L${cx - 18} 88`} />
      <path d={`M${cx} 74 L${cx + lean} 82`} />
      <path d={`M${cx} 92 L${cx - 12} 118`} />
      <path d={`M${cx} 92 L${cx + 12} 118`} />
      <circle cx={cx} cy="50" r="13" fill="#f6dec4" />
      <path d={`M${cx - 12} 48 Q${cx} 36 ${cx + 12} 48`} fill="none" />
      <circle cx={cx - 5} cy="49" r="1.25" fill={INK} stroke="none" />
      <circle cx={cx + 5} cy="49" r="1.25" fill={INK} stroke="none" />
      <path d={`M${cx - 5} 55 Q${cx} 60 ${cx + 5} 55`} fill="none" />
    </g>
  );
}
