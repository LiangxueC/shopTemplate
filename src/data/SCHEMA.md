# Shop Config Schema

每个店铺的数据都是一个符合以下结构的 JSON 对象。这是整个模板"可配置化"的核心 —— 换店铺只需要换这个对象，不需要碰组件代码。

```jsonc
{
  "shopId": "joes-diner",              // slug，用于生成 demo 链接 demo-joes-diner.vercel.app
  "vertical": "restaurant",             // "restaurant" | "salon" —— 控制文案措辞（"菜单" vs "服务项目"）
  "theme": "warm-wood",                 // "warm-wood" | "modern-minimal" | "retro-barber"
  "themeOverrides": {                    // 可选：不改预设主题，只微调颜色
    "accent": "#B5652D",                 // 主强调色（按钮、价格、高亮）
    "accent2": "#6B7A4A"                 // 次强调色（分类标题、demo水印底色）
  },
  "demoMode": true,                     // true = 显示 DEMO 水印，锁定联系表单提交，隐藏域名绑定入口

  "meta": {
    "name": "Joe's Diner",
    "tagline": "街角开了30年的老味道",
    "logoUrl": "",                      // 留空则显示店名首字母
    "heroImageUrl": ""
  },

  "contact": {
    "phone": "(661) 555-0192",
    "email": "hello@joesdiner.com",
    "address": "123 Main St, Bakersfield, CA",
    "lat": 35.3733,
    "lng": -119.0187,
    "socials": {
      "instagram": "",
      "facebook": "",
      "yelp": ""
    }
  },

  "hours": [
    { "day": "Mon", "open": "09:00", "close": "20:00", "closed": false },
    { "day": "Tue", "open": "09:00", "close": "20:00", "closed": false },
    { "day": "Wed", "open": "09:00", "close": "20:00", "closed": false },
    { "day": "Thu", "open": "09:00", "close": "20:00", "closed": false },
    { "day": "Fri", "open": "09:00", "close": "21:00", "closed": false },
    { "day": "Sat", "open": "10:00", "close": "21:00", "closed": false },
    { "day": "Sun", "open": "", "close": "", "closed": true }
  ],

  "about": {
    "description": "长段介绍文字，讲店铺历史、理念。",
    "highlights": ["特色1", "特色2", "特色3"]
  },

  "items": [
    // restaurant: 菜单项 / salon: 服务项目，字段通用
    {
      "id": "item-1",
      "category": "招牌菜",
      "name": "经典芝士汉堡",
      "price": "12.99",
      "description": "手打牛肉饼，现烤面包",
      "imageUrl": ""
    }
  ],

  "gallery": ["", "", ""]              // 图片 URL 数组
}
```

## 字段说明补充

- `vertical` 决定的是**文案措辞**：restaurant 显示"菜单"，salon 显示"服务项目"和"预约"按钮；组件逻辑完全一致，不需要写两套组件。
- `theme` 三选一，由店主/你来选，与 vertical 无强制绑定关系（比如现代美甲店也可以选 warm-wood）。
- `themeOverrides` 是可选的——不填就完全用预设主题的颜色。填了 `accent`/`accent2` 就只覆盖这两个颜色变量，字体、圆角、间距等仍然继承自预设主题。适合"这家店喜欢自己的品牌色，但整体调性用现代简约就行"这种场景。
- `demoMode` 是整个"先做后谈"策略的开关：为 true 时页面右上角有 DEMO 水印角标，联系表单点提交会弹出"上线后即可使用"提示而非真正发送。
- `items` 数组不区分菜单/服务，统一结构，靠 `category` 字段分组展示。
