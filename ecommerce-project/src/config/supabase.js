import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nmrkvpfkjatnfuqzzskz.supabase.co';
const supabaseAnonKey = 'sb_publishable_0HAkwW4jth2-SOpS2VnHiQ_U4FzkCbj';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
