import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://anivoighyguveolddrhs.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_K-qSLi5BZLa9Sx1kIJUqpQ_N4m7HZwj';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
