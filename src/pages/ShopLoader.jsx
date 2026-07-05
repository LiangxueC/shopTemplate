import { useEffect, useState } from 'react';
import { useParams, Routes, Route } from 'react-router-dom';
// 注意：这里的 Routes 是嵌套在父路由 /s/:shopId/* 下的，
// 所以内部路径必须写成相对路径（index / items / about / contact），
// 不能再写 "/" "/items" 这种绝对路径，否则匹配不到。
import { fetchShopBySlug } from '../lib/supabaseClient';
import { ShopProvider } from '../context/ShopContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DemoBanner from '../components/DemoBanner';
import Home from '../pages/Home';
import Items from '../pages/Items';
import About from '../pages/About';
import Contact from '../pages/Contact';

// /s/:shopId 路由：根据 URL 里的 slug 去 Supabase 读一条店铺数据并渲染。
// 这是给店主看 demo 用的真实路径，不需要重新构建/部署——
// 我们只要往数据库里插入一条新记录，链接就直接能用。
export default function ShopLoader() {
  const { shopId } = useParams();
  const [state, setState] = useState({ status: 'loading', shop: null, error: null });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading', shop: null, error: null });

    fetchShopBySlug(shopId)
      .then((shop) => {
        if (!cancelled) setState({ status: 'ready', shop, error: null });
      })
      .catch((err) => {
        if (!cancelled) setState({ status: 'error', shop: null, error: err.message });
      });

    return () => { cancelled = true; };
  }, [shopId]);

  if (state.status === 'loading') {
    return <div className="loader-state">Loading shop info…</div>;
  }
  if (state.status === 'error') {
    return (
      <div className="loader-state loader-state--error">
        Couldn't find this shop ({shopId}). {state.error}
      </div>
    );
  }

  const shop = state.shop;
  const cssVarOverrides = shop.themeOverrides
    ? {
        ...(shop.themeOverrides.accent && { '--accent': shop.themeOverrides.accent }),
        ...(shop.themeOverrides.accent2 && { '--accent-2': shop.themeOverrides.accent2 }),
      }
    : undefined;

  return (
    <div className={`theme-${shop.theme} app-shell`} style={cssVarOverrides}>
      <ShopProvider shop={shop}>
        <DemoBanner />
        <Header />
        <main>
          <Routes>
            <Route index element={<Home />} />
            <Route path="items" element={<Items />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </ShopProvider>
    </div>
  );
}
