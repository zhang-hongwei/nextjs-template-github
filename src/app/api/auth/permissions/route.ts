import { NextResponse } from 'next/server';
import { auth } from '@/lib/next-auth';
import { getUserPermissions } from '@/database/queries/rbac';

export async function GET() {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const permissions = await getUserPermissions(session.user.id);
    
    return NextResponse.json({
      permissions,
      userId: session.user.id,
    });
  } catch (error) {
    console.error('Error fetching permissions:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}