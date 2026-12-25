import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://nmrkvpfkjatnfuqzzskz.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_0HAkwW4jth2-SOpS2VnHiQ_U4FzkCbj';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
