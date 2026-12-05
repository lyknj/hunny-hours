import {
  BIRTHDAY_ENTER,
  BIRTHDAY_GIFT_LABEL,
  BIRTHDAY_GIFT_REVEAL,
  BIRTHDAY_HEADLINE,
  BIRTHDAY_WELCOME,
} from '../../config/personalization';
import { useGame } from '../../hooks/GameContext';

export function BirthdayIntro() {
  const { save, ui, dispatch } = useGame();
  if (!ui.showBirthday) return null;

  return (
    <div className="birthday-overlay" role="dialog" aria-labelledby="bday-title">
      <div className="birthday-card">
        <p className="birthday-eyebrow">hunny hours</p>
        <h1 id="bday-title">{BIRTHDAY_HEADLINE}</h1>
        <p className="birthday-welcome">{BIRTHDAY_WELCOME}</p>

        {!save.birthday.giftOpened ? (
          <button
            type="button"
            className="gift-box"
            onClick={() => dispatch({ type: 'OPEN_GIFT' })}
          >
            <span className="gift-lid" />
            <span className="gift-body" />
            <span className="gift-bow" />
            <span className="gift-label">{BIRTHDAY_GIFT_LABEL}</span>
          </button>
        ) : (
          <p className="gift-reveal">{BIRTHDAY_GIFT_REVEAL}</p>
        )}

        <button
          type="button"
          className="btn btn-primary"
          disabled={!save.birthday.giftOpened && !save.birthday.introSeen}
          onClick={() => {
            if (!save.birthday.giftOpened) {
              dispatch({ type: 'OPEN_GIFT' });
              return;
            }
            dispatch({ type: 'DISMISS_BIRTHDAY' });
          }}
        >
          {save.birthday.giftOpened ? BIRTHDAY_ENTER : 'open gift first'}
        </button>
      </div>
    </div>
  );
}
