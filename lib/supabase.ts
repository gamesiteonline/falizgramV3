import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jviwccyctmhvedvgwlqd.supabase.co',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_hHz2mhP7z2lQYGWtz4HduA_oj7urY9l'
)
