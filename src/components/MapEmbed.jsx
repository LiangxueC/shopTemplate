import { useShop } from '../context/ShopContext';

export default function MapEmbed() {
  const shop = useShop();
  const { lat, lng, address } = shop.contact;
  // Public embed URL, no API key needed. After closing the deal, swap in a
  // key-based embed for nicer styling if desired.
  const src = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

  return (
    <section className="map-section">
      <h2 className="section-title">Location</h2>
      <div className="map-embed">
        <iframe
          title="Store location map"
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <p className="map-address">{address}</p>
    </section>
  );
}
