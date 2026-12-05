import { DAILY_GOAL_MINUTES } from '../../config/personalization';
import { useGame } from '../../hooks/GameContext';
import { lastNDays, todayKey } from '../../utils/dates';

export function StatsPanel() {
  const { save, ui, dispatch } = useGame();
  if (ui.panel !== 'stats') return null;

  const days = lastNDays(7);
  const byDate = new Map(save.stats.history.map((h) => [h.date, h]));
  const today = byDate.get(todayKey());
  const maxMin = Math.max(
    25,
    ...days.map((d) => byDate.get(d)?.focusMinutes ?? 0),
  );

  return (
    <aside className="side-panel" aria-label="study stats">
      <header className="side-panel-header">
        <h2>study journal</h2>
        <button
          type="button"
          className="icon-btn"
          onClick={() => dispatch({ type: 'SET_PANEL', panel: 'none' })}
          aria-label="close"
        >
          ×
        </button>
      </header>

      <div className="stats-grid">
        <div>
          <span className="stat-value">{save.stats.totalFocusMinutes}</span>
          <span className="stat-label">total focus min</span>
        </div>
        <div>
          <span className="stat-value">{save.stats.totalSessions}</span>
          <span className="stat-label">sessions</span>
        </div>
        <div>
          <span className="stat-value">{save.stats.currentStreak}</span>
          <span className="stat-label">day streak</span>
        </div>
        <div>
          <span className="stat-value">{save.stats.bestStreak}</span>
          <span className="stat-label">best streak</span>
        </div>
      </div>

      <p className="panel-note">
        today: {today?.focusMinutes ?? 0}/{DAILY_GOAL_MINUTES} min toward daily
        goal
      </p>

      <h3 className="subhead">last 7 days</h3>
      <div className="history-bars" role="img" aria-label="seven day focus history">
        {days.map((d) => {
          const mins = byDate.get(d)?.focusMinutes ?? 0;
          const h = Math.round((mins / maxMin) * 100);
          return (
            <div key={d} className="history-col">
              <div className="history-bar-wrap">
                <div className="history-bar" style={{ height: `${h}%` }} />
              </div>
              <span>{d.slice(5)}</span>
              <span className="history-min">{mins}m</span>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
