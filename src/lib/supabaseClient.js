import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// anon key 是公开可见的 key（会打包进前端代码），这是 Supabase 设计上允许的，
// 真正的权限控制在上面 schema.sql 里的 row level security policy。
// 千万不要把 service role key 放进前端代码，那个只在 scripts/add-shop.mjs 里用。
export const supabase = url && anonKey ? createClient(url, anonKey) : null;

export async function fetchShopBySlug(shopId) {
  if (!supabase) {
    throw new Error('Supabase 未配置：请检查 .env.local 中的 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY');
  }
  const { data, error } = await supabase
    .from('shops')
    .select('data')
    .eq('shop_id', shopId)
    .single();

  if (error) throw error;
  return data.data; // jsonb 字段
}
