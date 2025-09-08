import { NextRequest, NextResponse } from 'next/server';
import { uploadImage, createThumbnail } from '@/lib/supabase';

export const POST = async (request: NextRequest) => {
  try {
    console.log('📤 开始处理图片上传请求');
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const bucket = formData.get('bucket') as string || 'meal-images';
    const path = formData.get('path') as string;
    const createThumb = formData.get('createThumbnail') === 'true';

    console.log('📋 请求参数:', { 
      fileName: file?.name, 
      fileSize: file?.size, 
      bucket, 
      path, 
      createThumb 
    });

    if (!file) {
      console.error('❌ 缺少文件参数');
      return NextResponse.json(
        { error: '缺少文件参数' },
        { status: 400 }
      );
    }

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

    // 上传原图
    console.log('🚀 开始上传原图到Supabase');
    const originalResult = await uploadImage({
      file,
      bucket,
      path
    });
    console.log('✅ 原图上传成功:', originalResult);

    let thumbnailResult = null;

    // 临时方案：直接使用原图作为缩略图
    if (createThumb) {
      console.log('⚠️  暂时使用原图作为缩略图（createThumbnail需要浏览器环境）');
      thumbnailResult = {
        url: originalResult.url,
        path: originalResult.path
      };
    }

    return NextResponse.json({
      success: true,
      data: {
        original: {
          url: originalResult.url,
          path: originalResult.path
        },
        thumbnail: thumbnailResult ? {
          url: thumbnailResult.url,
          path: thumbnailResult.path
        } : null
      }
    });

  } catch (error) {
    console.error('图片上传失败:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '上传失败' },
      { status: 500 }
    );
  }
};