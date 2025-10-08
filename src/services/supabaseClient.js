import { createClient } from '@supabase/supabase-js'

// ⚠️ Remplace ces valeurs par tes vraies clés Supabase
const supabaseUrl = 'YOUR_SUPABASE_URL'
const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseKey)

// 📝 Pour obtenir tes clés :
// 1. Va sur https://supabase.com
// 2. Crée un nouveau projet
// 3. Va dans Settings > API
// 4. Copie l'URL et la clé "anon" ici