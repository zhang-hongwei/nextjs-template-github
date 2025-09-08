const { createClient } = require('@supabase/supabase-js');

// 使用新的 API keys
const supabaseUrl = 'https://rivyvovqbhziryyimfqk.supabase.co';
const supabaseKey = 'sb_publishable_2WWkxYotbAWGrpdJzPg2Zg_2wi5ecII';

console.log('🔍 测试 Supabase 连接 (新keys)');
console.log('URL:', supabaseUrl);
console.log('Key:', supabaseKey.substring(0, 15) + '...');

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    console.log('\n📡 测试基本连接...');
    
    // 测试列出 buckets
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    if (bucketsError) {
      console.error('❌ 列出 buckets 失败:', bucketsError);
      return;
    }
    
    console.log('✅ Buckets 列表:', buckets.map(b => b.name));
    
    // 测试 food_diary bucket 是否存在
    const foodDiaryBucket = buckets.find(b => b.name === 'food_diary');
    if (!foodDiaryBucket) {
      console.error('❌ food_diary bucket 不存在');
      console.log('📝 可用的 buckets:', buckets.map(b => b.name));
      return;
    }
    
    console.log('✅ food_diary bucket 存在');
    console.log('📊 Bucket 详情:', foodDiaryBucket);
    
  } catch (error) {
    console.error('💥 测试过程出错:', error);
  }
}

testConnection();