import { SHOP_ITEMS } from '../../config/shop';
import { useGame } from '../../hooks/GameContext';

export function ShopPanel() {
  const { save, ui, dispatch } = useGame();
  if (ui.panel !== 'shop') return null;

  return (
    <aside className="side-panel shop-panel" aria-label="hunny shop">
      <header className="side-panel-header">
        <h2>hunny shop</h2>
        <button
          type="button"
          className="icon-btn"
          onClick={() => dispatch({ type: 'SET_PANEL', panel: 'none' })}
          aria-label="close"
        >
          ×
        </button>
      </header>
      <p className="panel-note">
        {save.economy.coins} hunny coins · buy to decorate your room
      </p>
      <ul className="shop-list">
        {SHOP_ITEMS.map((item) => {
          const owned = save.inventory.ownedItemIds.includes(item.id);
          const equipped = save.inventory.equippedItemIds.includes(item.id);
          return (
            <li key={item.id} className="shop-item">
              <div className="shop-item-art" data-item={item.id} aria-hidden />
              <div className="shop-item-info">
                <strong>
                  {item.name}
                  {item.birthdayExclusive ? ' · birthday' : ''}
                </strong>
                <p>{item.description}</p>
                <span className="price">
                  {item.price === 0 ? 'free' : `${item.price} coins`}
                </span>
              </div>
              <div className="shop-item-actions">
                {!owned ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => dispatch({ type: 'BUY_ITEM', id: item.id })}
                    disabled={
                      item.price > 0 && save.economy.coins < item.price
                    }
                  >
                    buy
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn"
                    onClick={() =>
                      dispatch({ type: 'TOGGLE_EQUIP', id: item.id })
                    }
                  >
                    {equipped ? 'unequip' : 'equip'}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
