import { CookieMethods, CookieOptionsWithName, createBrowserClient } from '@supabase/ssr'
import { SupabaseClientOptions } from '@supabase/supabase-js'

export function createClient(
  options?: SupabaseClientOptions<'public'> & {
    cookies?: CookieMethods
    cookieOptions?: CookieOptionsWithName
    isSingleton?: boolean
    fetch?: typeof fetch
  }
) {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, options)
}
