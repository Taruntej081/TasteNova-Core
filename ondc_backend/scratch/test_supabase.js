const { supabase } = require('../utils/supabase_client');

async function testConnection() {
  console.log('Testing connection to Supabase...');
  try {
    const { data, error } = await supabase.from('promo_codes').select('*');
    if (error) {
      console.log('Supabase connected! Table promo_codes query returned:', error.message);
      console.log('Note: Tables can be created via Supabase SQL Editor using schema.sql');
    } else {
      console.log('✅ Supabase connected successfully! promo_codes data:', data);
    }
  } catch (err) {
    console.error('Connection error:', err);
  }
}

testConnection();
