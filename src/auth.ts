// 重新导出 NextAuth 配置，现在使用 lib/next-auth 中的配置
export { handlers, auth, signIn, signOut } from "@/lib/next-auth";

// Type augmentation for TypeScript
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      provider?: string;
    };
  }
  
  interface User {
    provider?: string;
  }
}