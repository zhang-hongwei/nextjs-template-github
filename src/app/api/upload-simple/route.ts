import { NextRequest, NextResponse } from 'next/server';
import { nanoid } from 'nanoid';

export const POST = async (request: NextRequest) => {
  try {
    console.log('📤 开始处理简单图片上传');
    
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

    // 生成唯一文件名
    const timestamp = new Date().getTime();
    const randomId = nanoid(10);
    const fileExtension = file.name.split('.').pop() || 'jpg';
    const fileName = `${timestamp}_${randomId}.${fileExtension}`;
    const filePath = `meals/${fileName}`;

    // 使用Supabase REST API上传
    const supabaseUrl = 'https://rivyvovqbhziryyimfqk.supabase.co';
    const uploadUrl = `${supabaseUrl}/storage/v1/object/meal-images/${filePath}`;
    
    console.log('🚀 上传到:', uploadUrl);

    // 准备请求头 - 使用service role key进行服务端上传
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    
    const uploadResponse = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'Content-Type': file.type,
        'x-upsert': 'false'
      },
      body: file
    });

    console.log('📡 上传响应状态:', uploadResponse.status);

    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text();
      console.error('❌ 上传失败:', errorText);
      
      // 如果是认证问题，尝试使用anon key
      if (uploadResponse.status === 401 || uploadResponse.status === 403) {
        console.log('🔄 尝试使用anon key重新上传');
        const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        
        const retryResponse = await fetch(uploadUrl, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${anonKey}`,
            'Content-Type': file.type,
            'apikey': anonKey
          },
          body: file
        });

        if (!retryResponse.ok) {
          const retryError = await retryResponse.text();
          console.error('❌ 重试上传也失败:', retryError);
          return NextResponse.json(
            { error: `上传失败: ${retryResponse.status} - ${retryError}` },
            { status: 500 }
          );
        }
        
        console.log('✅ 重试上传成功');
      } else {
        return NextResponse.json(
          { error: `上传失败: ${uploadResponse.status} - ${errorText}` },
          { status: 500 }
        );
      }
    }

    // 构建公共URL
    const publicUrl = `${supabaseUrl}/storage/v1/object/public/meal-images/${filePath}`;
    
    console.log('✅ 上传成功，公共URL:', publicUrl);

    return NextResponse.json({
      success: true,
      data: {
        original: {
          url: publicUrl,
          path: filePath
        },
        thumbnail: {
          url: publicUrl,
          path: filePath
        }
      }
    });

  } catch (error) {
    console.error('💥 上传过程出错:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '上传失败' },
      { status: 500 }
    );
  }
};