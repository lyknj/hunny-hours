import { useEffect } from 'react';
import {
  ENVELOPE_NOTE,
  ENVELOPE_TITLE,
  FRIENDSHIP_LETTER,
  FRIENDSHIP_LETTER_TITLE,
  PHOTO_CAPTION,
} from '../../config/personalization';
import { useGame } from '../../hooks/GameContext';
import { FriendshipPortraitArt } from '../StudyRoom/FriendshipPortrait';

export function LetterModal() {
  const { ui, dispatch } = useGame();

  useEffect(() => {
    if (!ui.showLetter && !ui.showEnvelope) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (ui.showLetter) dispatch({ type: 'SET_LETTER', open: false });
      if (ui.showEnvelope) dispatch({ type: 'SET_ENVELOPE', open: false });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ui.showLetter, ui.showEnvelope, dispatch]);

  if (ui.showLetter) {
    return (
      <div className="modal-backdrop" role="dialog" aria-labelledby="letter-title">
        <div className="modal-card letter-card">
          <div className="letter-portrait-wrap">
            <svg
              className="friendship-portrait"
              viewBox="0 0 140 140"
              role="img"
              aria-label={PHOTO_CAPTION}
            >
              <FriendshipPortraitArt />
            </svg>
          </div>
          <p className="photo-caption">{PHOTO_CAPTION}</p>
          <article className="letter-sheet">
            <h2 id="letter-title">{FRIENDSHIP_LETTER_TITLE}</h2>
            <pre className="letter-body">{FRIENDSHIP_LETTER}</pre>
          </article>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch({ type: 'SET_LETTER', open: false })}
          >
            close
          </button>
        </div>
      </div>
    );
  }

  if (ui.showEnvelope) {
    return (
      <div className="modal-backdrop" role="dialog" aria-labelledby="env-title">
        <div className="modal-card letter-card envelope-card">
          <article className="letter-sheet envelope-sheet">
            <h2 id="env-title">{ENVELOPE_TITLE}</h2>
            <pre className="letter-body">{ENVELOPE_NOTE}</pre>
          </article>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch({ type: 'SET_ENVELOPE', open: false })}
          >
            tuck away
          </button>
        </div>
      </div>
    );
  }

  return null;
}
