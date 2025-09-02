# Sitemap 模块

这个模块负责生成网站的 sitemap.xml 和配置 robots.txt。

## 文件结构

```
src/lib/sitemap/
├── index.ts        # 模块导出
├── config.ts       # Sitemap 配置
├── generator.ts    # Sitemap 生成器
└── README.md       # 文档
```

## 使用方法

### 1. 配置静态路由

在 `config.ts` 中编辑 `staticRoutes` 数组：

```typescript
export const staticRoutes: SitemapRoute[] = [
  {
    path: '/',
    changeFrequency: 'daily',
    priority: 1.0,
  },
  {
    path: '/about',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  // 添加更多静态页面...
];
```

### 2. 配置动态路由（可选）

如果你有动态内容（如博客文章），在 `config.ts` 中添加生成器：

```typescript
export const dynamicRouteGenerators = [
  async () => {
    const posts = await fetchBlogPosts();
    return posts.map(post => ({
      path: `/blog/${post.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
      lastModified: post.updatedAt,
    }));
  },
];
```

### 3. 设置网站 URL

在环境变量中设置你的网站 URL：

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 自动生成的文件

- `/sitemap.xml` - 网站地图
- `/robots.txt` - 爬虫规则

## API

### SitemapGenerator

主要的 sitemap 生成器类。

```typescript
const generator = new SitemapGenerator();

// 生成 sitemap
const sitemap = await generator.generate();

// 获取 sitemap URL
const sitemapUrl = generator.getSitemapUrl();
```

### SitemapRoute

路由配置接口：

```typescript
interface SitemapRoute {
  path: string;                                           // 路径
  changeFrequency?: MetadataRoute.Sitemap[0]['changeFrequency']; // 更新频率
  priority?: MetadataRoute.Sitemap[0]['priority'];        // 优先级 (0.0 - 1.0)
  lastModified?: Date | string;                          // 最后修改时间
}
```

## 性能优化

### 缓存机制
- 动态路由生成器结果会被缓存 5 分钟，减少外部 API 调用
- 如果动态路由生成失败，会使用缓存数据作为降级方案

### lastModified 处理
- 只有明确提供 `lastModified` 的路由才会设置该字段
- 静态页面不设置 `lastModified`，避免搜索引擎认为内容频繁更新

### 类型安全
- `SitemapRoute` 接口直接继承 Next.js `MetadataRoute.Sitemap` 类型
- 确保类型完全一致，避免类型转换错误

## 扩展

### 添加静态页面
在 `config.ts` 的 `staticRoutes` 数组中添加：

```typescript
{
  path: '/new-page',
  changeFrequency: 'monthly',
  priority: 0.8,
  // lastModified: '2024-01-01', // 可选：只有内容真正变化时才设置
}
```

### 添加动态路由
替换 `config.ts` 中的默认空生成器：

```typescript
async () => {
  const posts = await fetchBlogPosts(); // 你的数据源
  return posts.map(post => ({
    path: `/blog/${post.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
    lastModified: post.updatedAt, // 使用真实的更新时间
  }));
}
```

## 多语言支持

如需支持多语言，可以扩展 `SitemapRoute` 接口：

```typescript
interface SitemapRoute {
  path: string;
  changeFrequency?: MetadataRoute.Sitemap[0]['changeFrequency'];
  priority?: MetadataRoute.Sitemap[0]['priority'];
  lastModified?: Date | string;
  alternates?: {
    languages?: Record<string, string>;
  };
}
```