import { createClient } from '@qtc-repo/common/supabase/component'
import { GetToken, ActiveSessionResource } from '@clerk/types'
import { SupabaseClient } from '@supabase/supabase-js'

class SupabaseClerkClient {
  private supabaseClient: SupabaseClient | null = null
  private getToken: GetToken
  private session: ActiveSessionResource | null

  constructor(getToken: GetToken, session: ActiveSessionResource | null) {
    this.getToken = getToken
    this.session = session
    this.initializeClient()
  }

  private async initializeClient() {
    const client = createClient({
      global: {
        fetch: async (url: RequestInfo | URL, options: RequestInit = {}) => {
          const token = await this.getAuthToken()
          const headers = new Headers(options.headers || {})
          headers.set('Authorization', `Bearer ${token}`)
          return fetch(url, { ...options, headers })
        },
      },
    })

    this.supabaseClient = client
    await this.updateRealtimeAuth()
  }

  private async getAuthToken() {
    return this.getToken({ template: 'supabase' })
  }

  private async updateRealtimeAuth() {
    if (this.supabaseClient) {
      const token = await this.getAuthToken()
      this.supabaseClient.realtime.setAuth(token)
    }
  }

  public getClient() {
    return this.supabaseClient
  }

  public async refreshToken() {
    if (this.session) {
      await this.updateRealtimeAuth()
    }
  }
}

export default SupabaseClerkClient
