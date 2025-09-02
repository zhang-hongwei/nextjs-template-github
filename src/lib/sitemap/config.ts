/**
 * Sitemap 配置文件
 */

import { MetadataRoute } from 'next';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export interface SitemapRoute {
  path: string;
  changeFrequency?: MetadataRoute.Sitemap[0]['changeFrequency'];
  priority?: MetadataRoute.Sitemap[0]['priority'];
  lastModified?: Date | string;
}

/**
 * 静态页面路由配置
 * 在这里添加你的静态页面路径
 */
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
  {
    path: '/privacy',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  {
    path: '/terms',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
];

/**
 * 动态路由生成器配置
 * 如果你有动态路由（如博客文章、产品页面等），可以在这里配置
 */
export const dynamicRouteGenerators: Array<() => Promise<SitemapRoute[]>> = [
  // 默认空生成器，避免 Promise.all 报错
  async () => {
    // 示例：博客文章
    // const posts = await fetchBlogPosts();
    // return posts.map(post => ({
    //   path: `/blog/${post.slug}`,
    //   changeFrequency: 'weekly' as const,
    //   priority: 0.6,
    //   lastModified: post.updatedAt,
    // }));
    
    return []; // 默认返回空数组
  },
  
  // 更多动态路由生成器可以添加在这里...
];