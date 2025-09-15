import { NextRequest } from 'next/server';
import { SitemapService } from '@/lib/sitemap/service';

/**
 * 动态生成分页的 sitemap
 * 支持 Next.js 15 的多 sitemap 架构
 */

const sitemapService = new SitemapService();
const cacheConfig = sitemapService.getCacheConfig();

// 导出缓存配置
export const revalidate = cacheConfig.revalidate;
export const dynamic = cacheConfig.dynamic;

/**
 * 生成所有 sitemap IDs
 */
export async function generateStaticParams() {
  const ids = await sitemapService.generateSitemapIds();
  return ids;
}

/**
 * 处理 sitemap 请求
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sitemap = await sitemapService.generateSitemapById(params.id);

    // 转换为 XML 格式
    const xml = generateSitemapXML(sitemap);

    return new Response(xml, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': `public, max-age=${cacheConfig.revalidate}`,
      },
    });
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return new Response('Sitemap generation failed', { status: 500 });
  }
}

/**
 * 生成 sitemap XML
 */
function generateSitemapXML(entries: any[]): string {
  const urlsets = entries.map(entry => {
    const alternates = entry.alternates?.languages
      ? Object.entries(entry.alternates.languages)
          .map(([lang, url]) =>
            `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url}"/>`
          )
          .join('\n')
      : '';

    return `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${entry.lastModified?.toISOString() || new Date().toISOString()}</lastmod>
    <changefreq>${entry.changeFrequency || 'monthly'}</changefreq>
    <priority>${entry.priority || 0.5}</priority>
${alternates}
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsets}
</urlset>`;
}