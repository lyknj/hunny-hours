import { COMPANION_LIST } from '../../config/companions';
import { ENVIRONMENTS } from '../../config/constants';
import { KEEPSAKE_LABEL } from '../../config/personalization';
import { useGame } from '../../hooks/GameContext';
import type { CompanionId } from '../../types/game';

export function SettingsPanel() {
  const { save, ui, dispatch } = useGame();
  if (ui.panel !== 'settings') return null;

  return (
    <aside className="side-panel" aria-label="settings">
      <header className="side-panel-header">
        <h2>room settings</h2>
        <button
          type="button"
          className="icon-btn"
          onClick={() => dispatch({ type: 'SET_PANEL', panel: 'none' })}
          aria-label="close"
        >
          ×
        </button>
      </header>

      <h3 className="subhead">companion</h3>
      <div className="chip-row">
        {COMPANION_LIST.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`chip ${save.prefs.companionId === c.id ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_COMPANION', id: c.id })}
          >
            {c.name}
          </button>
        ))}
      </div>

      <label className="check">
        <input
          type="checkbox"
          checked={save.prefs.showSecondCompanion}
          onChange={() =>
            dispatch({ type: 'TOGGLE_PREF', key: 'showSecondCompanion' })
          }
        />
        show a second friend nearby
      </label>

      {save.prefs.showSecondCompanion && (
        <div className="chip-row">
          {COMPANION_LIST.filter((c) => c.id !== save.prefs.companionId).map(
            (c) => (
              <button
                key={c.id}
                type="button"
                className={`chip ${save.prefs.secondaryCompanionId === c.id ? 'active' : ''}`}
                onClick={() =>
                  dispatch({
                    type: 'SET_SECONDARY',
                    id: c.id as CompanionId,
                  })
                }
              >
                {c.name}
              </button>
            ),
          )}
        </div>
      )}

      <h3 className="subhead">environment</h3>
      <div className="chip-row">
        {ENVIRONMENTS.map((env) => (
          <button
            key={env.id}
            type="button"
            className={`chip ${save.prefs.environmentId === env.id ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ENV', id: env.id })}
            title={env.description}
          >
            {env.name}
          </button>
        ))}
      </div>

      <label className="check">
        <input
          type="checkbox"
          checked={save.prefs.dialogueEnabled}
          onChange={() =>
            dispatch({ type: 'TOGGLE_PREF', key: 'dialogueEnabled' })
          }
        />
        companion dialogue
      </label>

      <label className="check">
        <input
          type="checkbox"
          checked={save.prefs.distractionFree}
          onChange={() =>
            dispatch({ type: 'TOGGLE_PREF', key: 'distractionFree' })
          }
        />
        distraction-free mode
      </label>

      <button
        type="button"
        className="btn"
        onClick={() => dispatch({ type: 'REOPEN_KEEPSAKE' })}
      >
        {KEEPSAKE_LABEL}
      </button>
    </aside>
  );
}
