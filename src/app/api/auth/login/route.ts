import { signIn } from '@/auth';
import { NextRequest, NextResponse } from 'next/server';
import type { ApiResponse } from '@/types/api.d';

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginData {
  user?: {
    id: string;
    email: string;
    name?: string;
  };
  redirectUrl?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json();
    const { username, password } = body;

    // 调用 NextAuth.js 的 signIn
    const result = await signIn('credentials', {
      username,
      password,
      redirect: false, // 设置为 false 获取结果而不是重定向
    });

    // 解析 NextAuth.js 的返回结果
    if (result?.error) {
      const response: ApiResponse<null> = {
        success: false,
        code: result.error,
        msg: getErrorMessage(result.error),
        data: null,
      };
      return NextResponse.json(response, { status: 401 });
    }

    if (result?.ok) {
      const response: ApiResponse<LoginData> = {
        success: true,
        code: 'LOGIN_SUCCESS',
        msg: '登录成功',
        data: {
          user: result.user ? {
            id: result.user.id,
            email: result.user.email || '',
            name: result.user.name || undefined,
          } : undefined,
          redirectUrl: result.url || '/dashboard',
        },
      };
      return NextResponse.json(response);
    }

    // 默认失败情况
    const response: ApiResponse<null> = {
      success: false,
      code: 'UNKNOWN_ERROR',
      msg: '登录失败，请稍后重试',
      data: null,
    };
    return NextResponse.json(response, { status: 500 });

  } catch (error) {
    console.error('Login API Error:', error);
    const response: ApiResponse<null> = {
      success: false,
      code: 'SERVER_ERROR',
      msg: '服务器错误',
      data: null,
    };
    return NextResponse.json(response, { status: 500 });
  }
}

// 错误信息映射
function getErrorMessage(errorCode: string): string {
  const errorMessages: Record<string, string> = {
    'CredentialsSignin': '用户名或密码错误',
    'OAuthSignin': 'OAuth 登录失败',
    'OAuthCallback': 'OAuth 回调处理失败',
    'OAuthCreateAccount': '无法创建 OAuth 账户',
    'EmailCreateAccount': '无法创建邮箱账户',
    'Callback': '回调处理失败',
    'OAuthAccountNotLinked': 'OAuth 账户未关联到现有账户',
    'EmailSignin': '邮箱登录失败',
    'CredentialsSignup': '注册失败',
    'SessionRequired': '需要登录访问',
    'AccessDenied': '访问被拒绝',
    'Verification': '验证失败',
  };

  return errorMessages[errorCode] || '登录失败，请稍后重试';
}