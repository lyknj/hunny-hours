import { AudioPanel } from './components/Audio/AudioPanel';
import { BirthdayIntro } from './components/Birthday/BirthdayIntro';
import { CompanionFigure } from './components/Companion/CompanionSvg';
import { DialogueBubble } from './components/Dialogue/DialogueBubble';
import { ShopPanel } from './components/Shop/ShopPanel';
import { StatsPanel } from './components/Stats/StatsPanel';
import { StudyRoom } from './components/StudyRoom/StudyRoom';
import { TasksPanel } from './components/Tasks/TasksPanel';
import { TimerPanel } from './components/Timer/TimerPanel';
import { Confetti } from './components/UI/Confetti';
import { LetterModal } from './components/UI/LetterModal';
import { SettingsPanel } from './components/UI/SettingsPanel';
import { Toast } from './components/UI/Toast';
import { APP_SUBTITLE, APP_TITLE } from './config/personalization';
import { GameProvider, useGame } from './hooks/GameContext';
import type { CompanionState, PanelId } from './types/game';

function companionStateFromTimer(
  mode: string,
  status: string,
  celebrating: boolean,
): CompanionState {
  if (celebrating) return 'celebrate';
  if (status === 'running' && mode === 'focus') return 'study';
  if (mode === 'shortBreak' || mode === 'longBreak') return 'break';
  return 'idle';
}

function Shell() {
  const { save, ui, dispatch, speak } = useGame();
  const df = save.prefs.distractionFree;
  const focusActive =
    save.timer.session.status === 'running' &&
    save.timer.session.mode === 'focus';
  const cState = companionStateFromTimer(
    save.timer.session.mode,
    save.timer.session.status,
    ui.confetti,
  );

  const openPanel = (panel: PanelId) => {
    dispatch({
      type: 'SET_PANEL',
      panel: ui.panel === panel ? 'none' : panel,
    });
  };

  return (
    <div className={`app ${df ? 'distraction-free' : ''}`}>
      <header className="top-bar">
        <div className="brand">
          <h1>{APP_TITLE}</h1>
          {!df && <p>{APP_SUBTITLE}</p>}
        </div>
        <div className="top-meta">
          <span className="coin-pill" title="hunny coins">
            {save.economy.coins} coins
          </span>
          <button
            type="button"
            className={`btn ${df ? 'btn-primary' : ''}`}
            onClick={() =>
              dispatch({ type: 'TOGGLE_PREF', key: 'distractionFree' })
            }
          >
            {df ? 'exit focus view' : 'focus view'}
          </button>
        </div>
      </header>

      <main className="main-stage">
        <div className="room-stage">
          <StudyRoom
            environment={save.prefs.environmentId}
            equipped={save.inventory.equippedItemIds}
            focusActive={focusActive}
            onPhotoClick={() => dispatch({ type: 'SET_LETTER', open: true })}
            onEnvelopeClick={() =>
              dispatch({ type: 'SET_ENVELOPE', open: true })
            }
          >
            <div
              className={`companion-layer${
                save.prefs.showSecondCompanion &&
                save.prefs.secondaryCompanionId &&
                save.prefs.secondaryCompanionId !== save.prefs.companionId
                  ? ' has-secondary'
                  : ''
              }`}
            >
              <CompanionFigure
                id={save.prefs.companionId}
                state={cState}
                onClick={() => speak('clicked')}
              />
              {save.prefs.showSecondCompanion &&
                save.prefs.secondaryCompanionId &&
                save.prefs.secondaryCompanionId !== save.prefs.companionId && (
                  <CompanionFigure
                    id={save.prefs.secondaryCompanionId}
                    state={cState === 'study' ? 'idle' : cState}
                    secondary
                    onClick={() =>
                      speak('clicked', save.prefs.secondaryCompanionId!)
                    }
                  />
                )}
            </div>
          </StudyRoom>
          <DialogueBubble />
        </div>

        <div className="control-column">
          <TimerPanel />
          {!df && (
            <nav className="nav-rail" aria-label="main">
              {(
                [
                  ['tasks', 'tasks'],
                  ['shop', 'shop'],
                  ['stats', 'journal'],
                  ['audio', 'ambience'],
                  ['settings', 'settings'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`nav-btn ${ui.panel === id ? 'active' : ''}`}
                  onClick={() => openPanel(id)}
                >
                  {label}
                </button>
              ))}
            </nav>
          )}
          </div>
      </main>

      {!df && (
        <div className="panels-row">
          <TasksPanel />
          <ShopPanel />
          <StatsPanel />
          <AudioPanel />
          <SettingsPanel />
        </div>
      )}

      <BirthdayIntro />
      <LetterModal />
      <Confetti />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <Shell />
    </GameProvider>
  );
}
