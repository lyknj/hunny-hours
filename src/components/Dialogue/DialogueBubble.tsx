import { useGame } from '../../hooks/GameContext';

export function DialogueBubble() {
  const { ui, dismissDialogue, save } = useGame();
  if (!ui.dialogue || !save.prefs.dialogueEnabled) return null;

  return (
    <div className="dialogue-bubble" role="status">
      <p>{ui.dialogue.text}</p>
      <button type="button" className="dialogue-dismiss" onClick={dismissDialogue}>
        dismiss
      </button>
    </div>
  );
}
