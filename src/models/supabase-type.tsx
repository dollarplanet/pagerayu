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
      access_group: {
        Row: {
          access: string
          created_at: string
          groups: string[]
          id: number
        }
        Insert: {
          access: string
          created_at?: string
          groups?: string[]
          id?: number
        }
        Update: {
          access?: string
          created_at?: string
          groups?: string[]
          id?: number
        }
        Relationships: []
      }
      event_active: {
        Row: {
          challenge: number
          challenge_remain: number
          created_at: string
          expired_at: string | null
          id: number
          seller: string
          updated_at: string
        }
        Insert: {
          challenge: number
          challenge_remain: number
          created_at?: string
          expired_at?: string | null
          id?: number
          seller: string
          updated_at?: string
        }
        Update: {
          challenge?: number
          challenge_remain?: number
          created_at?: string
          expired_at?: string | null
          id?: number
          seller?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_active_seller_fkey"
            columns: ["seller"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      event_disable: {
        Row: {
          challenge: number
          created_at: string
          expired_at: string | null
          finished_at: string
          id: number
          is_success: boolean | null
          seller: string | null
          updated_at: string
        }
        Insert: {
          challenge: number
          created_at?: string
          expired_at?: string | null
          finished_at?: string
          id?: number
          is_success?: boolean | null
          seller?: string | null
          updated_at?: string
        }
        Update: {
          challenge?: number
          created_at?: string
          expired_at?: string | null
          finished_at?: string
          id?: number
          is_success?: boolean | null
          seller?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_disable_seller_fkey"
            columns: ["seller"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      invitation: {
        Row: {
          created_at: string
          creator: string
          expired_at: string | null
          expired_checked: boolean | null
          id: number
          man: string | null
          status: number
          theme_id: number
          trashed_at: string | null
          updated_at: string
          url: string
          woman: string | null
        }
        Insert: {
          created_at?: string
          creator?: string
          expired_at?: string | null
          expired_checked?: boolean | null
          id?: number
          man?: string | null
          status?: number
          theme_id: number
          trashed_at?: string | null
          updated_at?: string
          url: string
          woman?: string | null
        }
        Update: {
          created_at?: string
          creator?: string
          expired_at?: string | null
          expired_checked?: boolean | null
          id?: number
          man?: string | null
          status?: number
          theme_id?: number
          trashed_at?: string | null
          updated_at?: string
          url?: string
          woman?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invitation_creator_fkey"
            columns: ["creator"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitation_theme_id_fkey"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "theme"
            referencedColumns: ["id"]
          }
        ]
      }
      invitation_detail: {
        Row: {
          closing_sentence: string | null
          contract_address: string | null
          contract_at: string | null
          contract_latitude: number | null
          contract_longitude: number | null
          contract_title: string | null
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
          music: string | null
          opening_sentence: string | null
          quote: string | null
          reception_address: string | null
          reception_at: string | null
          reception_latitude: number | null
          reception_longitude: number | null
          reception_title: string | null
          story_title: string | null
          updated_at: string
          upper_title: string | null
          video: string | null
          woman_father: string | null
          woman_mother: string | null
          woman_nickname: string | null
        }
        Insert: {
          closing_sentence?: string | null
          contract_address?: string | null
          contract_at?: string | null
          contract_latitude?: number | null
          contract_longitude?: number | null
          contract_title?: string | null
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
          music?: string | null
          opening_sentence?: string | null
          quote?: string | null
          reception_address?: string | null
          reception_at?: string | null
          reception_latitude?: number | null
          reception_longitude?: number | null
          reception_title?: string | null
          story_title?: string | null
          updated_at?: string
          upper_title?: string | null
          video?: string | null
          woman_father?: string | null
          woman_mother?: string | null
          woman_nickname?: string | null
        }
        Update: {
          closing_sentence?: string | null
          contract_address?: string | null
          contract_at?: string | null
          contract_latitude?: number | null
          contract_longitude?: number | null
          contract_title?: string | null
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
          music?: string | null
          opening_sentence?: string | null
          quote?: string | null
          reception_address?: string | null
          reception_at?: string | null
          reception_latitude?: number | null
          reception_longitude?: number | null
          reception_title?: string | null
          story_title?: string | null
          updated_at?: string
          upper_title?: string | null
          video?: string | null
          woman_father?: string | null
          woman_mother?: string | null
          woman_nickname?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invitation_detail_inv_id_fkey"
            columns: ["inv_id"]
            isOneToOne: false
            referencedRelation: "invitation"
            referencedColumns: ["id"]
          }
        ]
      }
      invitation_gift: {
        Row: {
          account_name: string | null
          account_number: string | null
          created_at: string
          id: number
          inv_id: number
          payment_id: number
          updated_at: string
        }
        Insert: {
          account_name?: string | null
          account_number?: string | null
          created_at?: string
          id?: number
          inv_id: number
          payment_id: number
          updated_at?: string
        }
        Update: {
          account_name?: string | null
          account_number?: string | null
          created_at?: string
          id?: number
          inv_id?: number
          payment_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitation_gift_inv_id_fkey"
            columns: ["inv_id"]
            isOneToOne: false
            referencedRelation: "invitation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitation_gift_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payment"
            referencedColumns: ["id"]
          }
        ]
      }
      invitation_greeting: {
        Row: {
          created_at: string
          description: string | null
          id: number
          inv_id: number
          present: boolean | null
          updated_at: string
          writer: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: number
          inv_id: number
          present?: boolean | null
          updated_at?: string
          writer?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: number
          inv_id?: number
          present?: boolean | null
          updated_at?: string
          writer?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invitation_greeting_inv_id_fkey"
            columns: ["inv_id"]
            isOneToOne: false
            referencedRelation: "invitation"
            referencedColumns: ["id"]
          }
        ]
      }
      invitation_story: {
        Row: {
          created_at: string
          description: string | null
          id: number
          inv_id: number
          title: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: number
          inv_id: number
          title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: number
          inv_id?: number
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitation_story_inv_id_fkey"
            columns: ["inv_id"]
            isOneToOne: false
            referencedRelation: "invitation"
            referencedColumns: ["id"]
          }
        ]
      }
      invoice_fail: {
        Row: {
          created_at: string
          creator: string | null
          customer: string
          expired_at: string | null
          external_id: string | null
          id: number
          invoice_id: string | null
          items: Json | null
          method: string | null
          price: number | null
          reason: string | null
          updated_at: string
          url: string | null
        }
        Insert: {
          created_at?: string
          creator?: string | null
          customer: string
          expired_at?: string | null
          external_id?: string | null
          id?: number
          invoice_id?: string | null
          items?: Json | null
          method?: string | null
          price?: number | null
          reason?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          creator?: string | null
          customer?: string
          expired_at?: string | null
          external_id?: string | null
          id?: number
          invoice_id?: string | null
          items?: Json | null
          method?: string | null
          price?: number | null
          reason?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_fail_creator_fkey"
            columns: ["creator"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      invoice_pending: {
        Row: {
          created_at: string
          creator: string
          customer: string
          expired_at: string | null
          external_id: string
          id: number
          invoice_id: string | null
          items: Json | null
          price: number | null
          updated_at: string
          url: string | null
        }
        Insert: {
          created_at?: string
          creator: string
          customer: string
          expired_at?: string | null
          external_id: string
          id?: number
          invoice_id?: string | null
          items?: Json | null
          price?: number | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          creator?: string
          customer?: string
          expired_at?: string | null
          external_id?: string
          id?: number
          invoice_id?: string | null
          items?: Json | null
          price?: number | null
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_pending_creator_fkey"
            columns: ["creator"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      invoice_success: {
        Row: {
          channel: string | null
          created_at: string
          creator: string | null
          customer: string
          expired_at: string | null
          external_id: string | null
          id: number
          invoice_id: string | null
          items: Json | null
          method: string | null
          paid_amount: number | null
          paid_at: string
          price: number | null
          updated_at: string
          url: string | null
          voucher_id: number | null
        }
        Insert: {
          channel?: string | null
          created_at?: string
          creator?: string | null
          customer: string
          expired_at?: string | null
          external_id?: string | null
          id?: number
          invoice_id?: string | null
          items?: Json | null
          method?: string | null
          paid_amount?: number | null
          paid_at?: string
          price?: number | null
          updated_at?: string
          url?: string | null
          voucher_id?: number | null
        }
        Update: {
          channel?: string | null
          created_at?: string
          creator?: string | null
          customer?: string
          expired_at?: string | null
          external_id?: string | null
          id?: number
          invoice_id?: string | null
          items?: Json | null
          method?: string | null
          paid_amount?: number | null
          paid_at?: string
          price?: number | null
          updated_at?: string
          url?: string | null
          voucher_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_success_creator_fkey"
            columns: ["creator"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_success_voucher_id_fkey"
            columns: ["voucher_id"]
            isOneToOne: false
            referencedRelation: "voucher_disable"
            referencedColumns: ["id"]
          }
        ]
      }
      log: {
        Row: {
          created_at: string
          id: number
          message: string | null
        }
        Insert: {
          created_at?: string
          id?: number
          message?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          message?: string | null
        }
        Relationships: []
      }
      message: {
        Row: {
          created_at: string
          description: string | null
          expired_at: string | null
          id: number
          read: boolean
          target: string
          title: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          expired_at?: string | null
          id?: number
          read?: boolean
          target: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          expired_at?: string | null
          id?: number
          read?: boolean
          target?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_target_fkey"
            columns: ["target"]
            isOneToOne: false
            referencedRelation: "users"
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
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: number
          payment_logo?: string | null
          payment_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: number
          payment_logo?: string | null
          payment_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      theme: {
        Row: {
          created_at: string
          id: number
          name: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: number
          name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: number
          name?: string | null
          updated_at?: string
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
          updated_at: string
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
          updated_at?: string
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
          updated_at?: string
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
          updated_at: string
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
          updated_at?: string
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
          updated_at?: string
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
      voucher_active: {
        Row: {
          created_at: string
          event_id: number | null
          id: number
          seller: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          event_id?: number | null
          id?: number
          seller: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          event_id?: number | null
          id?: number
          seller?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "voucher_active_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "event_disable"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voucher_active_seller_fkey"
            columns: ["seller"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      voucher_disable: {
        Row: {
          claimed: boolean | null
          created_at: string
          event_id: number | null
          id: number
          reason: string | null
          seller: string | null
          updated_at: string
        }
        Insert: {
          claimed?: boolean | null
          created_at?: string
          event_id?: number | null
          id?: number
          reason?: string | null
          seller?: string | null
          updated_at?: string
        }
        Update: {
          claimed?: boolean | null
          created_at?: string
          event_id?: number | null
          id?: number
          reason?: string | null
          seller?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "voucher_disable_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "event_disable"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voucher_disable_seller_fkey"
            columns: ["seller"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      expired_status_update: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (Database["public"]["Tables"] & Database["public"]["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (Database["public"]["Tables"] &
      Database["public"]["Views"])
  ? (Database["public"]["Tables"] &
      Database["public"]["Views"])[PublicTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof Database["public"]["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof Database["public"]["Tables"]
  ? Database["public"]["Tables"][PublicTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof Database["public"]["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof Database["public"]["Tables"]
  ? Database["public"]["Tables"][PublicTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof Database["public"]["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof Database["public"]["Enums"]
  ? Database["public"]["Enums"][PublicEnumNameOrOptions]
  : never
