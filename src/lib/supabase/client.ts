import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

let supabase: ReturnType<typeof createClient> | null = null

if (supabaseUrl && supabaseAnonKey && supabaseUrl !== 'your_supabase_url_here') {
  supabase = createClient(supabaseUrl, supabaseAnonKey)
}

export { supabase }

export interface ConversionRecord {
  id: string
  user_id: string
  file_name: string
  file_size: number
  pages: number
  created_at: string
}

export interface User {
  id: string
  email: string
  created_at: string
}