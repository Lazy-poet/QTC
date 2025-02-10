import { SupabaseClient } from '@supabase/supabase-js'

export class FileService {
  private readonly supabaseClient: SupabaseClient
  private bucket: string

  constructor(supabaseClient: SupabaseClient, bucket: string = 'offer-letters') {
    this.supabaseClient = supabaseClient
    this.bucket = bucket
  }

  private async getSignedUrl(path: string, expiry: number = 3600): Promise<string> {
    try {
      const { data, error } = await this.supabaseClient.storage.from(this.bucket).createSignedUrl(path, expiry)

      if (error) {
        console.error('Error generating signed URL:', error)
        return ''
      }

      return data?.signedUrl
    } catch (error) {
      console.error('Unexpected error generating signed URL:', error)
      return ''
    }
  }

  setBucket(bucketName: string): void {
    this.bucket = bucketName
  }

  private getFilePath(url: string): string {
    // doing this to cater for previous entries that have full url saved in db
    return decodeURIComponent(url).split(`${this.bucket}/`).reverse()[0]
  }

  async constructImageUrl(url: string): Promise<string> {
    if (!url) return ''
    const path = this.getFilePath(url)
    return (await this.getSignedUrl(path)) || ''
  }

  async uploadFile(file: File, path: string): Promise<string> {
    try {
      const { data, error } = await this.supabaseClient.storage.from(this.bucket).upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      })

      if (error) {
        console.error('Error uploading file:', error)
        return ''
      }

      return data?.path
    } catch (error) {
      console.error('Unexpected error uploading file:', error)
      return ''
    }
  }

  async deleteFile(path: string): Promise<boolean> {
    try {
      const { error } = await this.supabaseClient.storage.from(this.bucket).remove([path])

      if (error) {
        console.error('Error deleting file:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Unexpected error deleting file:', error)
      return false
    }
  }

  async getPublicUrl(path: string): Promise<string> {
    try {
      const { data } = this.supabaseClient.storage.from(this.bucket).getPublicUrl(path)

      return data?.publicUrl || ''
    } catch (error) {
      console.error('Error getting public URL:', error)
      return ''
    }
  }
}
