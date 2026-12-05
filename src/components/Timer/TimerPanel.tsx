import { useGame } from '../../hooks/GameContext';
import { formatTime } from '../../utils/timer';
import { getAmbientMixer } from '../../utils/audio';

const MODE_LABEL: Record<string, string> = {
  focus: 'focus',
  shortBreak: 'short break',
  longBreak: 'long break',
};

export function TimerPanel() {
  const { save, remainingMs, dispatch, speak } = useGame();
  const { session, settings } = save.timer;
  const running = session.status === 'running';
  const paused = session.status === 'paused';

  const onStart = async () => {
    try {
      await getAmbientMixer().ensureStarted();
    } catch {
      /* audio optional */
    }
    dispatch({ type: 'TIMER_START', now: Date.now() });
    if (session.mode === 'focus') speak('focusStart');
    else speak('break');
  };

  return (
    <section className="panel timer-panel" aria-label="pomodoro timer">
      <div className="timer-mode">{MODE_LABEL[session.mode]}</div>
      <div className="timer-display" aria-live="polite">
        {formatTime(remainingMs)}
      </div>
      <div className="timer-status">
        {running ? 'running' : paused ? 'paused' : 'ready'}
        {session.mode === 'focus' && (
          <span className="timer-cycle">
            {' '}
            · {save.timer.completedFocusInCycle}/
            {settings.sessionsUntilLongBreak} to long break
          </span>
        )}
      </div>

      <div className="timer-actions">
        {!running ? (
          <button type="button" className="btn btn-primary" onClick={() => void onStart()}>
            {paused ? 'resume' : 'start'}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch({ type: 'TIMER_PAUSE', now: Date.now() })}
          >
            pause
          </button>
        )}
        <button
          type="button"
          className="btn"
          onClick={() => dispatch({ type: 'TIMER_RESET' })}
        >
          reset
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => dispatch({ type: 'TIMER_SKIP', now: Date.now() })}
        >
          skip
        </button>
      </div>

      <details className="timer-settings">
        <summary>timer settings</summary>
        <div className="settings-grid">
          <label>
            focus (min)
            <input
              type="number"
              min={1}
              max={120}
              value={settings.focusMinutes}
              disabled={running}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_SETTINGS',
                  settings: { focusMinutes: clampNum(e.target.value, 1, 120) },
                })
              }
            />
          </label>
          <label>
            short break
            <input
              type="number"
              min={1}
              max={60}
              value={settings.shortBreakMinutes}
              disabled={running}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_SETTINGS',
                  settings: {
                    shortBreakMinutes: clampNum(e.target.value, 1, 60),
                  },
                })
              }
            />
          </label>
          <label>
            long break
            <input
              type="number"
              min={1}
              max={90}
              value={settings.longBreakMinutes}
              disabled={running}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_SETTINGS',
                  settings: {
                    longBreakMinutes: clampNum(e.target.value, 1, 90),
                  },
                })
              }
            />
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={settings.autoTransition}
              onChange={() =>
                dispatch({
                  type: 'UPDATE_SETTINGS',
                  settings: { autoTransition: !settings.autoTransition },
                })
              }
            />
            auto-transition
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={() =>
                dispatch({
                  type: 'UPDATE_SETTINGS',
                  settings: { soundEnabled: !settings.soundEnabled },
                })
              }
            />
            session chime
          </label>
        </div>
      </details>
    </section>
  );
}

function clampNum(raw: string, min: number, max: number): number {
  const n = Number(raw);
  if (Number.isNaN(n)) return min;
  return Math.max(min, Math.min(max, Math.round(n)));
}
