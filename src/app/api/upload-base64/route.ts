import { NextRequest, NextResponse } from 'next/server';
import { uploadImage } from '@/lib/supabase';

export const POST = async (request: NextRequest) => {
  try {
    console.log('📤 开始处理图片上传');
    
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: '缺少文件参数' },
        { status: 400 }
      );
    }

    console.log('📋 文件信息:', {
      name: file.name,
      size: file.size,
      type: file.type
    });

    // 验证文件类型
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: '不支持的文件类型' },
        { status: 400 }
      );
    }

    // 验证文件大小 (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: '文件大小超过限制（5MB）' },
        { status: 400 }
      );
    }

    try {
      // 上传原图到 Supabase Storage
      const originalResult = await uploadImage({
        file,
        bucket: 'food_diary',
        path: 'originals'
      });

      console.log('✅ 原图上传成功:', originalResult.url);

      // 暂时使用原图作为缩略图
      const thumbnailResult = await uploadImage({
        file,
        bucket: 'food_diary', 
        path: 'thumbnails'
      });

      console.log('✅ 缩略图上传成功:', thumbnailResult.url);

      return NextResponse.json({
        success: true,
        data: {
          original: {
            url: originalResult.url,
            path: originalResult.path
          },
          thumbnail: {
            url: thumbnailResult.url,
            path: thumbnailResult.path
          }
        },
        message: '图片上传成功'
      });

    } catch (supabaseError) {
      console.error('💥 Supabase上传失败，降级到base64存储:', supabaseError);
      
      // 降级方案：使用base64
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const base64 = buffer.toString('base64');
      const dataUrl = `data:${file.type};base64,${base64}`;

      const timestamp = new Date().getTime();
      const tempPath = `temp_${timestamp}`;

      return NextResponse.json({
        success: true,
        data: {
          original: {
            url: dataUrl,
            path: tempPath
          },
          thumbnail: {
            url: dataUrl,
            path: tempPath
          }
        },
        message: 'Supabase不可用，已降级为base64存储'
      });
    }

  } catch (error) {
    console.error('💥 处理过程出错:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '处理失败' },
      { status: 500 }
    );
  }
};