import { useGame } from '../../hooks/GameContext';

export function Confetti() {
  const { ui } = useGame();
  if (!ui.confetti) return null;

  return (
    <div className="confetti-layer" aria-hidden>
      {Array.from({ length: 28 }).map((_, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${(i * 17) % 100}%`,
            animationDelay: `${(i % 8) * 0.08}s`,
            background: ['#e6b84d', '#d4a5a5', '#b8a9c9', '#9aae90', '#f6f0e4'][
              i % 5
            ],
          }}
        />
      ))}
    </div>
  );
}
