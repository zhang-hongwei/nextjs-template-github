const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://rivyvovqbhziryyimfqk.supabase.co',
  'sb_secret__BO40l7gn5tVRp-ppPtSsg_khnTiuVz' // 使用 service role key
);

async function checkBuckets() {
  try {
    const { data: buckets, error } = await supabase.storage.listBuckets();
    
    if (error) {
      console.error('❌ 错误:', error);
      return;
    }
    
    console.log('📦 所有 buckets:', buckets);
    
    if (buckets.length === 0) {
      console.log('🆕 没有 buckets，尝试创建 food_diary bucket...');
      
      const { data: newBucket, error: createError } = await supabase.storage.createBucket('food_diary', {
        public: true,
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
      });
      
      if (createError) {
        console.error('❌ 创建 bucket 失败:', createError);
      } else {
        console.log('✅ 成功创建 food_diary bucket:', newBucket);
      }
    }
    
  } catch (error) {
    console.error('💥 出错:', error);
  }
}

checkBuckets();