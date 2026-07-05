#!/usr/bin/env node
/**
 * 用法：node scripts/add-shop.mjs src/data/exampleRestaurant.json
 *
 * 读取一个符合 SCHEMA.md 的店铺 JSON 文件，upsert 进 Supabase 的 shops 表。
 * 跑完之后，demo 链接就是：
 *   https://你的vercel域名/s/<shopId>
 * 不需要重新构建或部署。
 *
 * 需要在 .env.local（或环境变量）里配置：
 *   SUPABASE_URL              （和前端用的 VITE_SUPABASE_URL 一样）
 *   SUPABASE_SERVICE_ROLE_KEY （注意不是 anon key，这个 key 有写权限，别泄露）
 */
import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'node:fs';
import { config } from 'dotenv';

config({ path: '.env.local' });

const filePath = process.argv[2];
if (!filePath) {
  console.error('用法: node scripts/add-shop.mjs <店铺json文件路径>');
  process.exit(1);
}

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error('缺少 SUPABASE_URL 或 SUPABASE_SERVICE_ROLE_KEY，请检查 .env.local');
  process.exit(1);
}

const shopData = JSON.parse(readFileSync(filePath, 'utf-8'));

if (!shopData.shopId) {
  console.error('JSON 文件里缺少 shopId 字段');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

const { error } = await supabase
  .from('shops')
  .upsert(
    { shop_id: shopData.shopId, data: shopData },
    { onConflict: 'shop_id' }
  );

if (error) {
  console.error('写入失败:', error.message);
  process.exit(1);
}

console.log(`✅ 已写入/更新：${shopData.meta?.name || shopData.shopId}`);
console.log(`Demo 链接: https://<你的vercel域名>/s/${shopData.shopId}`);
