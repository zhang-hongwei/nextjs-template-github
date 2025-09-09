/**
 * Server Component 模板
 * 用于页面入口、数据预取、SEO优化
 */

import type { Metadata } from "next";
import ClientContent from "./client-content";

// SEO metadata (仅在 Server Component 中可用)
export const metadata: Metadata = {
  title: "页面标题",
  description: "页面描述，用于SEO优化",
  keywords: ["关键词1", "关键词2"],
  openGraph: {
    title: "页面标题",
    description: "页面描述",
    images: ["/images/og-image.jpg"],
  },
};

// 服务端数据获取函数
async function getServerData() {
  // 可以直接访问数据库、文件系统或调用内部API
  try {
    const response = await fetch(`${process.env.API_URL}/data`, {
      headers: {
        'Authorization': `Bearer ${process.env.SECRET_TOKEN}`,
      },
      next: { revalidate: 3600 }, // 1小时缓存
    });

    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }

    return response.json();
  } catch (error) {
    console.error('Server data fetch error:', error);
    return null;
  }
}

// 页面参数类型定义
interface PageProps {
  params: { 
    id?: string;
    slug?: string;
  };
  searchParams: { 
    [key: string]: string | string[] | undefined;
  };
}

const ServerComponentPage = async ({ params, searchParams }: PageProps) => {
  // 服务端数据预取
  const serverData = await getServerData();
  
  // 可以进行服务端逻辑处理
  const processedData = {
    ...serverData,
    timestamp: new Date().toISOString(),
    pageParams: params,
    queryParams: searchParams,
  };

  return (
    <div>
      {/* 静态内容 - 服务端渲染 */}
      <header>
        <h1>页面标题</h1>
        <p>服务端渲染的描述内容</p>
      </header>

      {/* 数据展示 - 可以安全展示服务端数据 */}
      {serverData && (
        <section>
          <h2>服务端数据</h2>
          <pre>{JSON.stringify(processedData, null, 2)}</pre>
        </section>
      )}

      {/* 客户端交互组件 */}
      <ClientContent 
        initialData={processedData}
        params={params}
      />

      {/* 静态页脚 */}
      <footer>
        <p>© 2024 公司名称. 保留所有权利.</p>
      </footer>
    </div>
  );
};

export default ServerComponentPage;