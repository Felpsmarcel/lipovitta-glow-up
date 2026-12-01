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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      abandoned_checkouts: {
        Row: {
          abandoned_at: string
          cart_token: string
          created_at: string
          currency: string
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          id: string
          items: NonNullable<Json>
          raw: Json | null
          recovered_at: string | null
          recovered_order_id: string | null
          recovery_url: string | null
          reorder_url: string | null
          total: number | null
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          abandoned_at?: string
          cart_token: string
          created_at?: string
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          items?: NonNullable<Json>
          raw?: Json | null
          recovered_at?: string | null
          recovered_order_id?: string | null
          recovery_url?: string | null
          reorder_url?: string | null
          total?: number | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          abandoned_at?: string
          cart_token?: string
          created_at?: string
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          items?: NonNullable<Json>
          raw?: Json | null
          recovered_at?: string | null
          recovered_order_id?: string | null
          recovery_url?: string | null
          reorder_url?: string | null
          total?: number | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      affiliate_applications: {
        Row: {
          created_at: string
          email: string
          followers_range: string
          full_name: string
          id: string
          knows_product: boolean
          phone: string
          state: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          followers_range: string
          full_name: string
          id?: string
          knows_product?: boolean
          phone: string
          state: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          followers_range?: string
          full_name?: string
          id?: string
          knows_product?: boolean
          phone?: string
          state?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      campaign_analyses: {
        Row: {
          campaign_name: string | null
          created_at: string
          created_by: string
          error: string | null
          id: string
          model: string | null
          period_from: string | null
          period_to: string | null
          raw_input: string
          result: Json | null
          sales_snapshot: NonNullable<Json>
          source_type: string
          status: string
        }
        ComputedFields: never
        Insert: {
          campaign_name?: string | null
          created_at?: string
          created_by: string
          error?: string | null
          id?: string
          model?: string | null
          period_from?: string | null
          period_to?: string | null
          raw_input: string
          result?: Json | null
          sales_snapshot?: NonNullable<Json>
          source_type?: string
          status?: string
        }
        Update: {
          campaign_name?: string | null
          created_at?: string
          created_by?: string
          error?: string | null
          id?: string
          model?: string | null
          period_from?: string | null
          period_to?: string | null
          raw_input?: string
          result?: Json | null
          sales_snapshot?: NonNullable<Json>
          source_type?: string
          status?: string
        }
        Relationships: []
      }
      commercial_partner_applications: {
        Row: {
          business_type: string
          city: string
          cnpj: string
          company_name: string
          created_at: string
          email: string
          id: string
          phone: string
          responsible_name: string
          state: string
          status: string
          updated_at: string
          volume_notes: string | null
        }
        ComputedFields: never
        Insert: {
          business_type: string
          city: string
          cnpj: string
          company_name: string
          created_at?: string
          email: string
          id?: string
          phone: string
          responsible_name: string
          state: string
          status?: string
          updated_at?: string
          volume_notes?: string | null
        }
        Update: {
          business_type?: string
          city?: string
          cnpj?: string
          company_name?: string
          created_at?: string
          email?: string
          id?: string
          phone?: string
          responsible_name?: string
          state?: string
          status?: string
          updated_at?: string
          volume_notes?: string | null
        }
        Relationships: []
      }
      conversion_events: {
        Row: {
          buyer_hash: string | null
          created_at: string
          cta_location: string | null
          currency: string
          event_id: string | null
          event_name: string
          gift: string | null
          id: string
          is_test: boolean
          meta_status: string | null
          metadata: Json | null
          order_id: string | null
          page_url: string | null
          product_name: string | null
          sku: string | null
          source: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          value: number | null
        }
        ComputedFields: never
        Insert: {
          buyer_hash?: string | null
          created_at?: string
          cta_location?: string | null
          currency?: string
          event_id?: string | null
          event_name: string
          gift?: string | null
          id?: string
          is_test?: boolean
          meta_status?: string | null
          metadata?: Json | null
          order_id?: string | null
          page_url?: string | null
          product_name?: string | null
          sku?: string | null
          source?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          value?: number | null
        }
        Update: {
          buyer_hash?: string | null
          created_at?: string
          cta_location?: string | null
          currency?: string
          event_id?: string | null
          event_name?: string
          gift?: string | null
          id?: string
          is_test?: boolean
          meta_status?: string | null
          metadata?: Json | null
          order_id?: string | null
          page_url?: string | null
          product_name?: string | null
          sku?: string | null
          source?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          value?: number | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      ghl_outbox: {
        Row: {
          attempts: number
          created_at: string
          dedupe_key: string
          event_type: string
          id: string
          is_test: boolean
          last_error: string | null
          next_attempt_at: string
          payload: NonNullable<Json>
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          dedupe_key: string
          event_type: string
          id?: string
          is_test?: boolean
          last_error?: string | null
          next_attempt_at?: string
          payload: NonNullable<Json>
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          dedupe_key?: string
          event_type?: string
          id?: string
          is_test?: boolean
          last_error?: string | null
          next_attempt_at?: string
          payload?: NonNullable<Json>
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      internal_job_tokens: {
        Row: {
          created_at: string
          job_name: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          job_name: string
          token: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          job_name?: string
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      lipolovers_delivery_details: {
        Row: {
          address_number: string
          city: string
          complement: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          lead_id: string
          neighborhood: string
          phone: string
          postal_code: string
          state: string
          street_address: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address_number: string
          city: string
          complement?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          lead_id: string
          neighborhood: string
          phone: string
          postal_code: string
          state: string
          street_address: string
          updated_at?: string
        }
        Update: {
          address_number?: string
          city?: string
          complement?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          lead_id?: string
          neighborhood?: string
          phone?: string
          postal_code?: string
          state?: string
          street_address?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lipolovers_delivery_details_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: true
            referencedRelation: "lipolovers_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lipolovers_leads: {
        Row: {
          claim_token_hash: string | null
          created_at: string
          email: string
          event_id: string
          flavor: string
          full_name: string
          ghl_error: string | null
          ghl_status: string
          id: string
          origin: string
          paid_at: string | null
          paid_order_id: string | null
          payment_status: string
          phone: string
          plan: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          claim_token_hash?: string | null
          created_at?: string
          email: string
          event_id: string
          flavor: string
          full_name: string
          ghl_error?: string | null
          ghl_status?: string
          id?: string
          origin?: string
          paid_at?: string | null
          paid_order_id?: string | null
          payment_status?: string
          phone: string
          plan: string
          updated_at?: string
        }
        Update: {
          claim_token_hash?: string | null
          created_at?: string
          email?: string
          event_id?: string
          flavor?: string
          full_name?: string
          ghl_error?: string | null
          ghl_status?: string
          id?: string
          origin?: string
          paid_at?: string | null
          paid_order_id?: string | null
          payment_status?: string
          phone?: string
          plan?: string
          updated_at?: string
        }
        Relationships: []
      }
      mcp_action_log: {
        Row: {
          action: string
          actor_user_id: string | null
          created_at: string
          id: string
          idempotency_key: string
          request: Json | null
          response: Json | null
          status: string
          target_ref: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          idempotency_key: string
          request?: Json | null
          response?: Json | null
          status?: string
          target_ref?: string | null
          updated_at?: string
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          idempotency_key?: string
          request?: Json | null
          response?: Json | null
          status?: string
          target_ref?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      order_payments: {
        Row: {
          created_at: string
          evidence: NonNullable<Json>
          is_test: boolean
          order_id: string
          paid_at: string
          paid_at_provenance: string
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence?: NonNullable<Json>
          is_test?: boolean
          order_id: string
          paid_at: string
          paid_at_provenance?: string
          source: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          evidence?: NonNullable<Json>
          is_test?: boolean
          order_id?: string
          paid_at?: string
          paid_at_provenance?: string
          source?: string
          updated_at?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      yampi_orders: {
        Row: {
          created_at_yampi: string | null
          event: string | null
          event_id: string | null
          expected_value: number | null
          first_seen_at: string
          gift: string | null
          gift_source: string | null
          id: string
          is_test: boolean
          items: NonNullable<Json>
          last_seen_at: string
          order_id: string
          order_number: string | null
          paid_at: string | null
          payment_alias: string | null
          price_diff: number | null
          price_mismatch: boolean
          status: string | null
          updated_at_yampi: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          value_discount: number | null
          value_products: number | null
          value_total: number | null
        }
        ComputedFields: never
        Insert: {
          created_at_yampi?: string | null
          event?: string | null
          event_id?: string | null
          expected_value?: number | null
          first_seen_at?: string
          gift?: string | null
          gift_source?: string | null
          id?: string
          is_test?: boolean
          items?: NonNullable<Json>
          last_seen_at?: string
          order_id: string
          order_number?: string | null
          paid_at?: string | null
          payment_alias?: string | null
          price_diff?: number | null
          price_mismatch?: boolean
          status?: string | null
          updated_at_yampi?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          value_discount?: number | null
          value_products?: number | null
          value_total?: number | null
        }
        Update: {
          created_at_yampi?: string | null
          event?: string | null
          event_id?: string | null
          expected_value?: number | null
          first_seen_at?: string
          gift?: string | null
          gift_source?: string | null
          id?: string
          is_test?: boolean
          items?: NonNullable<Json>
          last_seen_at?: string
          order_id?: string
          order_number?: string | null
          paid_at?: string | null
          payment_alias?: string | null
          price_diff?: number | null
          price_mismatch?: boolean
          status?: string | null
          updated_at_yampi?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          value_discount?: number | null
          value_products?: number | null
          value_total?: number | null
        }
        Relationships: []
      }
      yampi_webhook_deliveries: {
        Row: {
          content_length: number | null
          created_at: string
          event: string | null
          id: string
          is_test: boolean
          outcome: string
          reason: string | null
          ref: string | null
          request_id: string
          signature_format: string | null
          signature_present: boolean
        }
        ComputedFields: never
        Insert: {
          content_length?: number | null
          created_at?: string
          event?: string | null
          id?: string
          is_test?: boolean
          outcome: string
          reason?: string | null
          ref?: string | null
          request_id: string
          signature_format?: string | null
          signature_present?: boolean
        }
        Update: {
          content_length?: number | null
          created_at?: string
          event?: string | null
          id?: string
          is_test?: boolean
          outcome?: string
          reason?: string | null
          ref?: string | null
          request_id?: string
          signature_format?: string | null
          signature_present?: boolean
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      daily_report_schedule_status: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      daily_sales_report: { Args: { _report_date?: string }; Returns: Json }
      gift_display_name: { Args: { _code: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      mcp_conversion_summary: {
        Args: { _days?: number; _include_tests?: boolean }
        Returns: Json
      }
      mcp_sales_metrics: {
        Args: { _days?: number; _include_tests?: boolean }
        Returns: Json
      }
      mcp_tracking_health: {
        Args: { _days?: number; _include_tests?: boolean }
        Returns: Json
      }
      paid_orders_detail: {
        Args: { _from: string; _to: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
