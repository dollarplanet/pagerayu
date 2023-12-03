/* eslint-disable no-unused-vars */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      inv: {
        Row: {
          created_at: string
          expired_checked: boolean | null
          expired_date: string | null
          id: number
          man_name: string | null
          on_trash: boolean | null
          seller: string
          status: number | null
          theme_id: number
          theme_name: string | null
          trash_date: string | null
          url: string
          woman_name: string | null
        }
        Insert: {
          created_at?: string
          expired_checked?: boolean | null
          expired_date?: string | null
          id?: number
          man_name?: string | null
          on_trash?: boolean | null
          seller: string
          status?: number | null
          theme_id: number
          theme_name?: string | null
          trash_date?: string | null
          url: string
          woman_name?: string | null
        }
        Update: {
          created_at?: string
          expired_checked?: boolean | null
          expired_date?: string | null
          id?: number
          man_name?: string | null
          on_trash?: boolean | null
          seller?: string
          status?: number | null
          theme_id?: number
          theme_name?: string | null
          trash_date?: string | null
          url?: string
          woman_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inv_seller_fkey"
            columns: ["seller"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_theme_id_fkey"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "theme"
            referencedColumns: ["id"]
          }
        ]
      }
      inv_detail: {
        Row: {
          closing_sentence: string | null
          contract_address: string | null
          contract_date: string | null
          contract_latitude: number | null
          contract_longitude: number | null
          contract_title: string | null
          cover: string | null
          created_at: string
          envelope_title: string | null
          gift_sentence: string | null
          gift_title: string | null
          greeting_title: string | null
          greeting_warning: string | null
          id: number
          inv_id: number
          ladies_first: boolean | null
          man_father: string | null
          man_mother: string | null
          man_nickname: string | null
          man_photo: string | null
          music: string | null
          opening_sentence: string | null
          quote: string | null
          reception_address: string | null
          reception_date: string | null
          reception_latitude: number | null
          reception_longitude: number | null
          reception_title: string | null
          story_title: string | null
          upper_title: string | null
          video: string | null
          woman_father: string | null
          woman_mother: string | null
          woman_nickname: string | null
          woman_photo: string | null
        }
        Insert: {
          closing_sentence?: string | null
          contract_address?: string | null
          contract_date?: string | null
          contract_latitude?: number | null
          contract_longitude?: number | null
          contract_title?: string | null
          cover?: string | null
          created_at?: string
          envelope_title?: string | null
          gift_sentence?: string | null
          gift_title?: string | null
          greeting_title?: string | null
          greeting_warning?: string | null
          id?: number
          inv_id: number
          ladies_first?: boolean | null
          man_father?: string | null
          man_mother?: string | null
          man_nickname?: string | null
          man_photo?: string | null
          music?: string | null
          opening_sentence?: string | null
          quote?: string | null
          reception_address?: string | null
          reception_date?: string | null
          reception_latitude?: number | null
          reception_longitude?: number | null
          reception_title?: string | null
          story_title?: string | null
          upper_title?: string | null
          video?: string | null
          woman_father?: string | null
          woman_mother?: string | null
          woman_nickname?: string | null
          woman_photo?: string | null
        }
        Update: {
          closing_sentence?: string | null
          contract_address?: string | null
          contract_date?: string | null
          contract_latitude?: number | null
          contract_longitude?: number | null
          contract_title?: string | null
          cover?: string | null
          created_at?: string
          envelope_title?: string | null
          gift_sentence?: string | null
          gift_title?: string | null
          greeting_title?: string | null
          greeting_warning?: string | null
          id?: number
          inv_id?: number
          ladies_first?: boolean | null
          man_father?: string | null
          man_mother?: string | null
          man_nickname?: string | null
          man_photo?: string | null
          music?: string | null
          opening_sentence?: string | null
          quote?: string | null
          reception_address?: string | null
          reception_date?: string | null
          reception_latitude?: number | null
          reception_longitude?: number | null
          reception_title?: string | null
          story_title?: string | null
          upper_title?: string | null
          video?: string | null
          woman_father?: string | null
          woman_mother?: string | null
          woman_nickname?: string | null
          woman_photo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inv_detail_inv_id_fkey"
            columns: ["inv_id"]
            isOneToOne: false
            referencedRelation: "inv"
            referencedColumns: ["id"]
          }
        ]
      }
      inv_gift: {
        Row: {
          account_name: string | null
          account_number: string | null
          created_at: string
          id: number
          inv_id: number
          payment_id: number
        }
        Insert: {
          account_name?: string | null
          account_number?: string | null
          created_at?: string
          id?: number
          inv_id: number
          payment_id: number
        }
        Update: {
          account_name?: string | null
          account_number?: string | null
          created_at?: string
          id?: number
          inv_id?: number
          payment_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "inv_gift_inv_id_fkey"
            columns: ["inv_id"]
            isOneToOne: false
            referencedRelation: "inv"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_gift_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payment"
            referencedColumns: ["id"]
          }
        ]
      }
      inv_story: {
        Row: {
          created_at: string
          description: string | null
          id: number
          inv_id: number
          title: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: number
          inv_id: number
          title?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: number
          inv_id?: number
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inv_story_inv_id_fkey"
            columns: ["inv_id"]
            isOneToOne: false
            referencedRelation: "inv"
            referencedColumns: ["id"]
          }
        ]
      }
      payment: {
        Row: {
          created_at: string
          id: number
          payment_logo: string | null
          payment_name: string | null
        }
        Insert: {
          created_at?: string
          id?: number
          payment_logo?: string | null
          payment_name?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          payment_logo?: string | null
          payment_name?: string | null
        }
        Relationships: []
      }
      theme: {
        Row: {
          created_at: string
          id: number
          name: string | null
        }
        Insert: {
          created_at?: string
          id?: number
          name?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          name?: string | null
        }
        Relationships: []
      }
      theme_asset: {
        Row: {
          bg: string | null
          created_at: string
          decor_1: string | null
          decor_2: string | null
          decor_3: string | null
          decor_4: string | null
          decor_5: string | null
          divider: string | null
          frame: string | null
          id: number
          theme_id: number
        }
        Insert: {
          bg?: string | null
          created_at?: string
          decor_1?: string | null
          decor_2?: string | null
          decor_3?: string | null
          decor_4?: string | null
          decor_5?: string | null
          divider?: string | null
          frame?: string | null
          id?: number
          theme_id: number
        }
        Update: {
          bg?: string | null
          created_at?: string
          decor_1?: string | null
          decor_2?: string | null
          decor_3?: string | null
          decor_4?: string | null
          decor_5?: string | null
          divider?: string | null
          frame?: string | null
          id?: number
          theme_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "theme_asset_theme_id_fkey"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "theme"
            referencedColumns: ["id"]
          }
        ]
      }
      theme_template: {
        Row: {
          closing_sentence: string | null
          contract_title: string | null
          created_at: string
          envelope_title: string | null
          gift_sentence: string | null
          gift_title: string | null
          greeting_title: string | null
          greeting_warning: string | null
          id: number
          opening_sentence: string | null
          quote: string | null
          reception_title: string | null
          story_title: string | null
          theme_id: number
          upper_title: string | null
        }
        Insert: {
          closing_sentence?: string | null
          contract_title?: string | null
          created_at?: string
          envelope_title?: string | null
          gift_sentence?: string | null
          gift_title?: string | null
          greeting_title?: string | null
          greeting_warning?: string | null
          id?: number
          opening_sentence?: string | null
          quote?: string | null
          reception_title?: string | null
          story_title?: string | null
          theme_id: number
          upper_title?: string | null
        }
        Update: {
          closing_sentence?: string | null
          contract_title?: string | null
          created_at?: string
          envelope_title?: string | null
          gift_sentence?: string | null
          gift_title?: string | null
          greeting_title?: string | null
          greeting_warning?: string | null
          id?: number
          opening_sentence?: string | null
          quote?: string | null
          reception_title?: string | null
          story_title?: string | null
          theme_id?: number
          upper_title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "theme_template_theme_id_fkey"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "theme"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
