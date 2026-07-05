import { useShop } from '../context/ShopContext';

export default function Gallery() {
  const shop = useShop();
  if (!shop.gallery?.length) return null;

  return (
    <section className="gallery">
      <h2 className="section-title">Gallery</h2>
      <div className="gallery__grid">
        {shop.gallery.map((url, i) => (
          <div className="gallery__item" key={i}>
            <img src={url} alt={`${shop.meta.name} photo ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}
