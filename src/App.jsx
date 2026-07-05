import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Header from './components/Header';
import Footer from './components/Footer';
import DemoBanner from './components/DemoBanner';
import Home from './pages/Home';
import Items from './pages/Items';
import About from './pages/About';
import Contact from './pages/Contact';
import ShopLoader from './pages/ShopLoader';

import exampleRestaurant from './data/exampleRestaurant.json';
import exampleSalon from './data/exampleSalon.json';

const EXAMPLES = {
  'joes-diner': exampleRestaurant,
  'luna-nails': exampleSalon,
};

const THEMES = ['warm-wood', 'modern-minimal', 'retro-barber'];

// DevPreviewSwitcher 只用于本地开发时快速切换店铺样例/主题做视觉验收。
function DevPreviewSwitcher({ shopKey, setShopKey, themeOverride, setThemeOverride }) {
  return (
    <div className="dev-switcher">
      <span>Local preview (no database) — real demo links live at /s/shop-slug</span>
      <label>
        Example shop:
        <select value={shopKey} onChange={(e) => setShopKey(e.target.value)}>
          {Object.keys(EXAMPLES).map((k) => (
            <option key={k} value={k}>{EXAMPLES[k].meta.name}</option>
          ))}
        </select>
      </label>
      <label>
        Theme:
        <select value={themeOverride} onChange={(e) => setThemeOverride(e.target.value)}>
          <option value="">(use data's default theme)</option>
          {THEMES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </label>
    </div>
  );
}

function LocalPreview() {
  const [shopKey, setShopKey] = useState('joes-diner');
  const [themeOverride, setThemeOverride] = useState('');

  const shop = EXAMPLES[shopKey];
  const activeTheme = themeOverride || shop.theme;
  const cssVarOverrides = shop.themeOverrides
    ? {
        ...(shop.themeOverrides.accent && { '--accent': shop.themeOverrides.accent }),
        ...(shop.themeOverrides.accent2 && { '--accent-2': shop.themeOverrides.accent2 }),
      }
    : undefined;

  return (
    <div className={`theme-${activeTheme} app-shell`} style={cssVarOverrides}>
      <ShopProvider shop={shop}>
        <DevPreviewSwitcher
          shopKey={shopKey}
          setShopKey={setShopKey}
          themeOverride={themeOverride}
          setThemeOverride={setThemeOverride}
        />
        <DemoBanner />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/items" element={<Items />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </ShopProvider>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* 真实 demo/上线链接：根据 slug 从 Supabase 拉数据 */}
      <Route path="/s/:shopId/*" element={<ShopLoader />} />
      {/* 本地开发预览：用本地 JSON，不碰数据库 */}
      <Route path="/*" element={<LocalPreview />} />
    </Routes>
  );
}
