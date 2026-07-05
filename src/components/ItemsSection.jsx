import { useShop, useVerticalCopy } from '../context/ShopContext';
import ItemCard from './ItemCard';

export default function ItemsSection({ limit }) {
  const shop = useShop();
  const copy = useVerticalCopy();

  const items = limit ? shop.items.slice(0, limit) : shop.items;
  const categories = [...new Set(items.map((i) => i.category))];

  return (
    <section className="items-section">
      <h2 className="section-title">{copy.itemsPageTitle}</h2>
      {categories.map((cat) => (
        <div key={cat} className="items-section__group">
          <h3 className="items-section__category">{cat}</h3>
          <div className="items-section__grid">
            {items.filter((i) => i.category === cat).map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
