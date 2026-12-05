import { useGame } from '../../hooks/GameContext';
import { getAmbientMixer } from '../../utils/audio';

export function AudioPanel() {
  const { save, ui, dispatch } = useGame();
  if (ui.panel !== 'audio') return null;

  const set = async (
    patch: Partial<{ rain: number; fireplace: number; forest: number; muted: boolean }>,
  ) => {
    try {
      const mixer = getAmbientMixer();
      await mixer.ensureStarted();
    } catch {
      /* optional */
    }
    dispatch({ type: 'SET_AUDIO', ...patch });
  };

  return (
    <aside className="side-panel" aria-label="ambient audio">
      <header className="side-panel-header">
        <h2>ambience</h2>
        <button
          type="button"
          className="icon-btn"
          onClick={() => dispatch({ type: 'SET_PANEL', panel: 'none' })}
          aria-label="close"
        >
          ×
        </button>
      </header>
      <p className="panel-note">procedural soft sounds — no files needed.</p>

      <label className="check">
        <input
          type="checkbox"
          checked={save.audio.muted}
          onChange={() => void set({ muted: !save.audio.muted })}
        />
        mute all
      </label>

      {(
        [
          ['rain', save.audio.rain],
          ['fireplace', save.audio.fireplace],
          ['forest', save.audio.forest],
        ] as const
      ).map(([key, value]) => (
        <label key={key} className="slider-label">
          {key}
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={value}
            disabled={save.audio.muted}
            onChange={(e) => void set({ [key]: Number(e.target.value) })}
          />
        </label>
      ))}
    </aside>
  );
}
