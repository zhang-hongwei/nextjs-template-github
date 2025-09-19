import { auth } from "../../auth";

/**
 * GitHub 认证服务
 * 从 next-auth session 中获取 GitHub access token
 */
export class GitHubAuthService {
  /**
   * 获取当前用户的 GitHub access token
   * @returns GitHub access token 或 null
   */
  static async getGitHubAccessToken(): Promise<string | null> {
    try {
      const session = await auth();

      if (!session?.githubAccessToken) {
        return null;
      }

      return session.githubAccessToken;
    } catch (error) {
      console.error('Error getting GitHub access token:', error);
      return null;
    }
  }

  /**
   * 检查用户是否已通过 GitHub 登录
   * @returns 是否已通过 GitHub 登录
   */
  static async isGitHubAuthenticated(): Promise<boolean> {
    try {
      const session = await auth();
      return !!(session?.user?.provider === 'github' && session?.githubAccessToken);
    } catch (error) {
      console.error('Error checking GitHub authentication:', error);
      return false;
    }
  }

  /**
   * 获取当前用户的 GitHub 用户信息
   * @returns GitHub 用户信息或 null
   */
  static async getGitHubUser() {
    try {
      const session = await auth();

      if (session?.user?.provider === 'github') {
        return {
          id: session.user.id,
          name: session.user.name,
          email: session.user.email,
          image: session.user.image,
        };
      }

      return null;
    } catch (error) {
      console.error('Error getting GitHub user:', error);
      return null;
    }
  }
}

export default GitHubAuthService;