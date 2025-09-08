import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const GET = async (request: NextRequest) => {
  try {
    console.log('🧪 测试Supabase连接');
    
    // 检查环境变量
    console.log('🔧 环境变量:', {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL,
      hasKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    });

    // 测试连接 - 列出存储桶
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    if (bucketsError) {
      console.error('❌ 获取存储桶列表失败:', bucketsError);
      return NextResponse.json({
        success: false,
        error: bucketsError.message,
        details: bucketsError
      }, { status: 500 });
    }

    console.log('📦 存储桶列表:', buckets);

    // 检查meal-images桶是否存在
    const mealImagesBucket = buckets?.find(bucket => bucket.name === 'meal-images');
    
    return NextResponse.json({
      success: true,
      data: {
        buckets: buckets?.map(b => ({ name: b.name, id: b.id })),
        hasMealImagesBucket: !!mealImagesBucket,
        totalBuckets: buckets?.length || 0
      }
    });

  } catch (error) {
    console.error('💥 Supabase测试失败:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
};