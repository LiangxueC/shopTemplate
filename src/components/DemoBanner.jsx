import { useShop } from '../context/ShopContext';

export default function DemoBanner() {
  const shop = useShop();
  if (!shop.demoMode) return null;

  return (
    <div className="demo-banner">
      <span className="demo-banner__dot" />
      DEMO PREVIEW · Domain and contact form will be fully enabled once live
    </div>
  );
}
