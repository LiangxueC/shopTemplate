# Shop Template

给餐馆/美甲店快速生成demo网站的模板。核心思路：一次部署，之后每个新店铺只是往数据库插一条记录，不需要重新构建。

## 本地开发

```bash
npm install
npm run dev
```

打开后默认走本地预览模式（顶部黑条可以切换示例店铺/主题），不需要 Supabase 也能看。

## 接入 Supabase（一次性设置）

1. 打开你的 Supabase 项目 → SQL Editor → 把 `supabase/schema.sql` 的内容跑一遍，建好 `shops` 表。
2. 复制 `.env.example` 为 `.env.local`，填入：
   - `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`（前端用，在 Supabase 项目设置 → API 里能找到）
   - `SUPABASE_SERVICE_ROLE_KEY`（只在本地跑脚本时用，千万别提交到 git 或放进前端代码）

## 新增一个店铺 demo（每次只要这一步）

```bash
npm run add-shop -- src/data/exampleRestaurant.json
```

跑完会打印出 demo 链接 `https://你的域名/s/joes-diner`。以后要改这个店铺信息，改一下 json 文件再跑一次同样的命令（`shopId` 一样会直接覆盖更新）。

## 部署到 Vercel（一次性设置）

```bash
npm install -g vercel   # 如果还没装过
vercel                  # 第一次会引导你登录、关联项目
```

部署时记得在 Vercel 项目设置里把 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY` 加到环境变量里（和 `.env.local` 一样的值）。之后每个新店铺 demo 都不需要重新跑 `vercel --prod`，因为页面是根据 URL 里的 slug 实时去 Supabase 读数据的。

只有你改了组件代码/样式本身，才需要重新 `vercel --prod` 部署一次。

## 成交后怎么办

- 把 `demoMode` 改成 `false`（在对应的 json 里改，然后 `npm run add-shop` 重新跑一遍），联系表单和域名绑定入口就会解锁。
- 绑定真实域名：在 Vercel 项目里加自定义域名，指向这个共享应用即可（不需要给每个店铺单独建项目）。
