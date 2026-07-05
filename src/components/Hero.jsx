import { useShop, useVerticalCopy } from '../context/ShopContext';

export default function Hero() {
  const shop = useShop();
  const copy = useVerticalCopy();

  return (
    <section
      className="hero"
      style={
        shop.meta.heroImageUrl
          ? { backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.35), rgba(0,0,0,0.15)), url(${shop.meta.heroImageUrl})` }
          : undefined
      }
    >
      <div className="hero__inner">
        <p className="hero__eyebrow">{shop.contact.address}</p>
        <h1 className="hero__title">{shop.meta.name}</h1>
        <p className="hero__tagline">{shop.meta.tagline}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href={`tel:${shop.contact.phone}`}>{copy.ctaLabel}</a>
          <a className="btn btn--ghost" href="#hours">View Hours</a>
        </div>
      </div>
    </section>
  );
}
