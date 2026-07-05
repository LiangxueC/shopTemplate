import { createContext, useContext } from 'react';

// ShopContext holds the currently rendered shop config JSON.
// Right now data comes from local example JSON; once Supabase is wired up,
// just pass the fetched row into <ShopProvider value={...}> — no component changes needed.
const ShopContext = createContext(null);

export function ShopProvider({ shop, children }) {
  return <ShopContext.Provider value={shop}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error('useShop must be used inside a <ShopProvider>');
  }
  return ctx;
}

// Returns vertical-specific copy so every component can pull consistent wording.
export function useVerticalCopy() {
  const shop = useShop();
  if (shop.vertical === 'salon') {
    return {
      itemsLabel: 'Services',
      itemsPageTitle: 'Services & Pricing',
      ctaLabel: 'Book Now',
      itemUnit: '+',
    };
  }
  // default: restaurant
  return {
    itemsLabel: 'Menu',
    itemsPageTitle: 'Menu',
    ctaLabel: 'Call to Reserve',
    itemUnit: '',
  };
}
