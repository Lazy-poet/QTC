import {type CookieOptions, createServerClient, serialize} from '@supabase/ssr'
import {type NextApiRequest, type NextApiResponse} from 'next'

export default function createClient(req: NextApiRequest, res: NextApiResponse) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const key = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY!;
    const supabase = createServerClient(
        url, key,
        {
            cookies: {
                get(name: string) {
                    return req.cookies[name]
                },
                set(name: string, value: string, options: CookieOptions) {
                    res.setHeader('Set-Cookie', serialize(name, value, options))
                },
                remove(name: string, options: CookieOptions) {
                    res.setHeader('Set-Cookie', serialize(name, '', options))
                },
            },
        }
    )

    return supabase
}