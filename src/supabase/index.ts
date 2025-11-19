
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://eweqpkwvkkystwqjhaxy.supabase.co'
const supabaseKey = process.env.API_KEY as string
export const supabase = createClient(supabaseUrl, supabaseKey)