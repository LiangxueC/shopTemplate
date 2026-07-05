import { Link, NavLink, useParams } from 'react-router-dom';
import { useShop, useVerticalCopy } from '../context/ShopContext';

export default function Header() {
  const shop = useShop();
  const copy = useVerticalCopy();
  const { shopId } = useParams();
  // Local preview has no shopId, links point to "/";
  // live demo/production links carry the /s/:shopId prefix.
  const base = shopId ? `/s/${shopId}` : '';
  const navClass = ({ isActive }) => (isActive ? 'is-active' : undefined);

  return (
    <header className="site-header">
      <Link to={`${base}/`} className="site-header__brand">
        {shop.meta.logoUrl ? (
          <img src={shop.meta.logoUrl} alt={shop.meta.name} className="site-header__logo" />
        ) : (
          <span className="site-header__monogram">{shop.meta.name.charAt(0)}</span>
        )}
        <span className="site-header__name">{shop.meta.name}</span>
      </Link>
      <nav className="site-header__nav">
        <NavLink end to={`${base}/`} className={navClass}>Home</NavLink>
        <NavLink to={`${base}/items`} className={navClass}>{copy.itemsLabel}</NavLink>
        <NavLink to={`${base}/about`} className={navClass}>About</NavLink>
        <NavLink to={`${base}/contact`} className={navClass}>Contact</NavLink>
      </nav>
      <a className="site-header__cta" href={`tel:${shop.contact.phone}`}>
        {copy.ctaLabel}
      </a>
    </header>
  );
}
