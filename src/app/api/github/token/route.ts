import { NextResponse } from 'next/server';
import { GitHubAuthService } from '@/services/github-auth.service';

/**
 * 获取当前用户的 GitHub access token
 */
export async function GET() {
  try {
    const token = await GitHubAuthService.getGitHubAccessToken();
    const isAuthenticated = await GitHubAuthService.isGitHubAuthenticated();

    if (!token || !isAuthenticated) {
      return NextResponse.json(
        { error: 'GitHub authentication required' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      token,
      authenticated: true,
    });
  } catch (error) {
    console.error('Error getting GitHub token:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}