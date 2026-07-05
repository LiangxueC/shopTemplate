import Hero from '../components/Hero';
import ItemsSection from '../components/ItemsSection';
import HoursTable from '../components/HoursTable';
import Gallery from '../components/Gallery';
import { Link, useParams } from 'react-router-dom';
import { useVerticalCopy } from '../context/ShopContext';

export default function Home() {
  const copy = useVerticalCopy();
  const { shopId } = useParams();
  const base = shopId ? `/s/${shopId}` : '';
  return (
    <>
      <Hero />
      <ItemsSection limit={3} />
      <p className="see-more"><Link to={`${base}/items`}>See full {copy.itemsLabel} →</Link></p>
      <HoursTable />
      <Gallery />
    </>
  );
}
