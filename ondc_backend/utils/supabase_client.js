require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL || 'https://fyqzigoyubabxmzcxwgo.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || 'sb_publishable_mLCOgIHYxoSwohyWDDoWhA_DPwMh0UQ';

let supabase = null;

try {
  supabase = createClient(supabaseUrl, supabaseKey);
  console.log('✅ Supabase Client initialized for project:', process.env.SUPABASE_PROJECT_ID || 'fyqzigoyubabxmzcxwgo');
} catch (error) {
  console.warn('⚠️ Could not initialize Supabase Client:', error.message);
}

module.exports = { supabase, supabaseUrl, supabaseKey };
