import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      site_settings: {
        Row: {
          id: string
          key: string
          value: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          value?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          value?: string | null
          updated_at?: string
        }
      }
      clergy: {
        Row: {
          id: string
          name: string
          role: string
          bio: string | null
          image_url: string | null
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          role: string
          bio?: string | null
          image_url?: string | null
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          role?: string
          bio?: string | null
          image_url?: string | null
          order_index?: number
          created_at?: string
        }
      }
      announcements: {
        Row: {
          id: string
          title: string
          content: string
          image_url: string | null
          published: boolean
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          image_url?: string | null
          published?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          content?: string
          image_url?: string | null
          published?: boolean
          created_at?: string
        }
      }
      events: {
        Row: {
          id: string
          title: string
          description: string
          event_date: string
          image_url: string | null
          published: boolean
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          event_date: string
          image_url?: string | null
          published?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          event_date?: string
          image_url?: string | null
          published?: boolean
          created_at?: string
        }
      }
      photo_albums: {
        Row: {
          id: string
          title: string
          description: string | null
          cover_image: string | null
          published: boolean
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          cover_image?: string | null
          published?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          cover_image?: string | null
          published?: boolean
          created_at?: string
        }
      }
      photos: {
        Row: {
          id: string
          album_id: string
          title: string | null
          description: string | null
          image_url: string
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          album_id: string
          title?: string | null
          description?: string | null
          image_url: string
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          album_id?: string
          title?: string | null
          description?: string | null
          image_url?: string
          order_index?: number
          created_at?: string
        }
      }
    }
  }
}