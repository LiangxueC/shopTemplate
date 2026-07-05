import { useShop } from '../context/ShopContext';
import Gallery from '../components/Gallery';

export default function About() {
  const shop = useShop();
  return (
    <section className="about">
      <h2 className="section-title">About Us</h2>
      <p className="about__desc">{shop.about.description}</p>
      <ul className="about__highlights">
        {shop.about.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <Gallery />
    </section>
  );
}
