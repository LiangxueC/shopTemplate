import { useVerticalCopy } from '../context/ShopContext';

export default function ItemCard({ item }) {
  const copy = useVerticalCopy();

  return (
    <article className="item-card">
      {item.imageUrl && (
        <div className="item-card__image">
          <img src={item.imageUrl} alt={item.name} loading="lazy" />
        </div>
      )}
      <div className="item-card__body">
        <div className="item-card__row">
          <h3 className="item-card__name">{item.name}</h3>
          <span className="item-card__price">${item.price}{copy.itemUnit}</span>
        </div>
        {item.description && <p className="item-card__desc">{item.description}</p>}
      </div>
    </article>
  );
}
