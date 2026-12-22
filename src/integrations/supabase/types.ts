export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      bible_books: {
        Row: {
          abbreviation: string
          chapters: number
          id: number
          name: string
          slug: string
          testament: string
          verse_count: number
        }
        ComputedFields: never
        Insert: {
          abbreviation: string
          chapters: number
          id: number
          name: string
          slug: string
          testament: string
          verse_count: number
        }
        Update: {
          abbreviation?: string
          chapters?: number
          id?: number
          name?: string
          slug?: string
          testament?: string
          verse_count?: number
        }
        Relationships: []
      }
      bible_books_import: {
        Row: {
          abbreviation: string
          chapters: number
          id: number
          name: string
          slug: string
          testament: string
          verse_count: number
        }
        ComputedFields: never
        Insert: {
          abbreviation: string
          chapters: number
          id: number
          name: string
          slug: string
          testament: string
          verse_count: number
        }
        Update: {
          abbreviation?: string
          chapters?: number
          id?: number
          name?: string
          slug?: string
          testament?: string
          verse_count?: number
        }
        Relationships: []
      }
      bible_verses: {
        Row: {
          book_id: number
          chapter: number
          id: number
          intro: string | null
          search_text: string
          text: string
          verse: number
        }
        ComputedFields: never
        Insert: {
          book_id: number
          chapter: number
          id?: never
          intro?: string | null
          search_text: string
          text: string
          verse: number
        }
        Update: {
          book_id?: number
          chapter?: number
          id?: never
          intro?: string | null
          search_text?: string
          text?: string
          verse?: number
        }
        Relationships: [
          {
            foreignKeyName: "bible_verses_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "bible_books"
            referencedColumns: ["id"]
          },
        ]
      }
      bible_verses_import: {
        Row: {
          book_id: number
          chapter: number
          intro: string | null
          search_text: string
          text: string
          verse: number
        }
        ComputedFields: never
        Insert: {
          book_id: number
          chapter: number
          intro?: string | null
          search_text: string
          text: string
          verse: number
        }
        Update: {
          book_id?: number
          chapter?: number
          intro?: string | null
          search_text?: string
          text?: string
          verse?: number
        }
        Relationships: []
      }
      bookmarks: {
        Row: {
          created_at: string
          id: string
          user_id: string
          verse_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          user_id: string
          verse_id: number
        }
        Update: {
          created_at?: string
          id?: string
          user_id?: string
          verse_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "bookmarks_verse_id_fkey"
            columns: ["verse_id"]
            isOneToOne: false
            referencedRelation: "bible_verses"
            referencedColumns: ["id"]
          },
        ]
      }
      highlights: {
        Row: {
          color: string
          created_at: string
          id: string
          user_id: string
          verse_id: number
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          user_id: string
          verse_id: number
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          user_id?: string
          verse_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "highlights_verse_id_fkey"
            columns: ["verse_id"]
            isOneToOne: false
            referencedRelation: "bible_verses"
            referencedColumns: ["id"]
          },
        ]
      }
      notes: {
        Row: {
          content: string
          created_at: string
          id: string
          title: string | null
          updated_at: string
          user_id: string
          verse_id: number | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id: string
          verse_id?: number | null
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id?: string
          verse_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "notes_verse_id_fkey"
            columns: ["verse_id"]
            isOneToOne: false
            referencedRelation: "bible_verses"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_completions: {
        Row: {
          completed_at: string
          day: number
          enrollment_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          day: number
          enrollment_id: string
          id?: string
        }
        Update: {
          completed_at?: string
          day?: number
          enrollment_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_completions_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "plan_enrollments"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_enrollments: {
        Row: {
          id: string
          plan_slug: string
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          plan_slug: string
          started_at?: string
          user_id: string
        }
        Update: {
          id?: string
          plan_slug?: string
          started_at?: string
          user_id?: string
        }
        Relationships: []
      }
      reading_progress: {
        Row: {
          book_id: number
          chapter: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          book_id: number
          chapter: number
          updated_at?: string
          user_id: string
        }
        Update: {
          book_id?: number
          chapter?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reading_progress_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "bible_books"
            referencedColumns: ["id"]
          },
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

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
