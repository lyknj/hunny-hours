import { useState } from 'react';
import { useGame } from '../../hooks/GameContext';

export function TasksPanel() {
  const { save, ui, dispatch } = useGame();
  const [text, setText] = useState('');

  if (ui.panel !== 'tasks') return null;

  return (
    <aside className="side-panel" aria-label="tasks">
      <header className="side-panel-header">
        <h2>tasks</h2>
        <button
          type="button"
          className="icon-btn"
          onClick={() => dispatch({ type: 'SET_PANEL', panel: 'none' })}
          aria-label="close"
        >
          ×
        </button>
      </header>

      <form
        className="task-form"
        onSubmit={(e) => {
          e.preventDefault();
          dispatch({ type: 'ADD_TASK', text });
          setText('');
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="something gentle to do…"
          maxLength={120}
        />
        <button type="submit" className="btn btn-primary" disabled={!text.trim()}>
          add
        </button>
      </form>

      <ul className="task-list">
        {save.tasks.length === 0 && (
          <li className="empty">no tasks yet — add one when you’re ready.</li>
        )}
        {save.tasks.map((task) => (
          <li key={task.id} className={task.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => dispatch({ type: 'TOGGLE_TASK', id: task.id })}
              />
              <span>{task.text}</span>
            </label>
            <button
              type="button"
              className="icon-btn"
              aria-label="delete task"
              onClick={() => dispatch({ type: 'DELETE_TASK', id: task.id })}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
