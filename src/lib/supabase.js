import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nhllpudzhilbcwxughlm.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5obGxwdWR6aGlsYmN3eHVnaGxtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1NjM4MjAsImV4cCI6MjA4MDEzOTgyMH0.RVMZNyDELeHAC8xwieKNcEqagbxzsGvx_ln5iHBvJ9I'

export const supabase = createClient(supabaseUrl, supabaseKey)
