import NextAuth from "next-auth";
import { db, users } from "@/database";
import { eq } from "drizzle-orm";

// 导入配置和providers
import { enabledProviders } from "./providers";
import authConfig from "./auth.config";

/**
 * NextAuth v5 配置
 * 
 * 特性：
 * - 支持自建验证系统（用户名密码）
 * - 支持第三方 OAuth（GitHub、Google等）
 * - JWT 会话策略
 * - 自动用户数据同步
 */
export const nextAuth = NextAuth({
  ...authConfig,
  providers: enabledProviders,
  
  callbacks: {
    ...authConfig.callbacks,
    
    // 扩展 JWT 回调，处理 OAuth 用户数据
    async jwt({ token, user, account }) {
      // 调用基础配置的 JWT 回调
      token = await authConfig.callbacks.jwt({ token, user, account });
      
      // 处理 OAuth 用户数据同步到数据库
      if (account && user && account.provider !== 'credentials') {
        // 检查用户是否已存在
        const [existingUser] = await db
          .select()
          .from(users)
          .where(eq(users.email, user.email!))
          .limit(1);

        if (!existingUser) {
          // 为 OAuth 用户创建记录
          const [newUser] = await db
            .insert(users)
            .values({
              email: user.email!,
              name: user.name,
              image: user.image,
              emailVerified: new Date(),
              // OAuth 用户没有密码字段
            })
            .returning();

          token.id = newUser.id;
        } else {
          token.id = existingUser.id;
          
          // 更新用户信息（如头像等）
          await db
            .update(users)
            .set({
              name: user.name,
              image: user.image,
              emailVerified: new Date(),
            })
            .where(eq(users.id, existingUser.id));
        }
      }

      return token;
    },
  },
});

// 导出 NextAuth 方法
export const { handlers, auth, signIn, signOut } = nextAuth;

export default nextAuth;