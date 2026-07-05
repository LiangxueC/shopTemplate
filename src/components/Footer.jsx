import { useShop } from '../context/ShopContext';

export default function Footer() {
  const shop = useShop();
  const { socials } = shop.contact;

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span>{shop.meta.name} © {new Date().getFullYear()}</span>
        <div className="site-footer__socials">
          {socials?.instagram && <a href={socials.instagram} target="_blank" rel="noreferrer">Instagram</a>}
          {socials?.facebook && <a href={socials.facebook} target="_blank" rel="noreferrer">Facebook</a>}
          {socials?.yelp && <a href={socials.yelp} target="_blank" rel="noreferrer">Yelp</a>}
        </div>
      </div>
    </footer>
  );
}
