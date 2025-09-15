import { NextRequest } from 'next/server';
import { SitemapService } from '@/lib/sitemap/service';

/**
 * 生成 sitemap index
 * 列出所有子 sitemap 文件
 */

const sitemapService = new SitemapService();
const cacheConfig = sitemapService.getCacheConfig();

export const revalidate = cacheConfig.revalidate;
export const dynamic = cacheConfig.dynamic;

export async function GET(request: NextRequest) {
  try {
    const sitemapIndex = await sitemapService.generateSitemapIndex();

    return new Response(sitemapIndex, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': `public, max-age=${cacheConfig.revalidate}`,
      },
    });
  } catch (error) {
    console.error('Error generating sitemap index:', error);
    return new Response('Sitemap index generation failed', { status: 500 });
  }
}