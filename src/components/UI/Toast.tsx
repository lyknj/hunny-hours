import { useGame } from '../../hooks/GameContext';

export function Toast() {
  const { ui } = useGame();
  if (!ui.toast) return null;
  return (
    <div className="toast" role="status">
      {ui.toast}
    </div>
  );
}
