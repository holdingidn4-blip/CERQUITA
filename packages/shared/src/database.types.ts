export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      admin_actions: {
        Row: {
          action: string;
          actor_id: string;
          created_at: string;
          id: number;
          note: string;
          target_entry: string | null;
          target_user: string | null;
        };
        ComputedFields: never;
        Insert: {
          action: string;
          actor_id: string;
          created_at?: string;
          id?: never;
          note: string;
          target_entry?: string | null;
          target_user?: string | null;
        };
        Update: {
          action?: string;
          actor_id?: string;
          created_at?: string;
          id?: never;
          note?: string;
          target_entry?: string | null;
          target_user?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'admin_actions_actor_id_fkey';
            columns: ['actor_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'admin_actions_target_user_fkey';
            columns: ['target_user'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      blacklist_entries: {
        Row: {
          appeal_note: string | null;
          appeal_reviewed_at: string | null;
          appeal_reviewed_by: string | null;
          appeal_status: string | null;
          appeal_text: string | null;
          appealed_at: string | null;
          created_at: string;
          created_by: string;
          device_hashes: string[];
          dni_number: string | null;
          id: string;
          lift_note: string | null;
          lifted_at: string | null;
          lifted_by: string | null;
          profile_id: string | null;
          reason: string;
          until: string | null;
        };
        ComputedFields: never;
        Insert: {
          appeal_note?: string | null;
          appeal_reviewed_at?: string | null;
          appeal_reviewed_by?: string | null;
          appeal_status?: string | null;
          appeal_text?: string | null;
          appealed_at?: string | null;
          created_at?: string;
          created_by: string;
          device_hashes?: string[];
          dni_number?: string | null;
          id?: string;
          lift_note?: string | null;
          lifted_at?: string | null;
          lifted_by?: string | null;
          profile_id?: string | null;
          reason: string;
          until?: string | null;
        };
        Update: {
          appeal_note?: string | null;
          appeal_reviewed_at?: string | null;
          appeal_reviewed_by?: string | null;
          appeal_status?: string | null;
          appeal_text?: string | null;
          appealed_at?: string | null;
          created_at?: string;
          created_by?: string;
          device_hashes?: string[];
          dni_number?: string | null;
          id?: string;
          lift_note?: string | null;
          lifted_at?: string | null;
          lifted_by?: string | null;
          profile_id?: string | null;
          reason?: string;
          until?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'blacklist_entries_appeal_reviewed_by_fkey';
            columns: ['appeal_reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'blacklist_entries_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'blacklist_entries_lifted_by_fkey';
            columns: ['lifted_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'blacklist_entries_profile_id_fkey';
            columns: ['profile_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      blacklisted_locations: {
        Row: {
          active: boolean;
          address_text: string | null;
          created_at: string;
          created_by: string | null;
          id: string;
          point: unknown;
          reason: string;
          severity: number;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          address_text?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          point: unknown;
          reason: string;
          severity?: number;
        };
        Update: {
          active?: boolean;
          address_text?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          point?: unknown;
          reason?: string;
          severity?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'blacklisted_locations_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      bypass_suspicions: {
        Row: {
          detected_at: string;
          distance_m: number;
          id: string;
          job_id: string;
          minutes_on_site: number;
          note: string | null;
          pro_id: string;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database['public']['Enums']['bypass_status'];
        };
        ComputedFields: never;
        Insert: {
          detected_at?: string;
          distance_m: number;
          id?: string;
          job_id: string;
          minutes_on_site: number;
          note?: string | null;
          pro_id: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database['public']['Enums']['bypass_status'];
        };
        Update: {
          detected_at?: string;
          distance_m?: number;
          id?: string;
          job_id?: string;
          minutes_on_site?: number;
          note?: string | null;
          pro_id?: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database['public']['Enums']['bypass_status'];
        };
        Relationships: [
          {
            foreignKeyName: 'bypass_suspicions_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: true;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'bypass_suspicions_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'bypass_suspicions_reviewed_by_fkey';
            columns: ['reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      chat_flags: {
        Row: {
          created_at: string;
          id: number;
          job_id: string;
          reason: string;
          sender_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: never;
          job_id: string;
          reason: string;
          sender_id: string;
        };
        Update: {
          created_at?: string;
          id?: never;
          job_id?: string;
          reason?: string;
          sender_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'chat_flags_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'chat_flags_sender_id_fkey';
            columns: ['sender_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      claims: {
        Row: {
          client_id: string;
          created_at: string;
          description: string;
          id: string;
          job_id: string;
          pro_id: string;
          resolution: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          client_id: string;
          created_at?: string;
          description: string;
          id?: string;
          job_id: string;
          pro_id: string;
          resolution?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
        };
        Update: {
          client_id?: string;
          created_at?: string;
          description?: string;
          id?: string;
          job_id?: string;
          pro_id?: string;
          resolution?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'claims_client_id_fkey';
            columns: ['client_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'claims_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'claims_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'claims_resolved_by_fkey';
            columns: ['resolved_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      client_coupons: {
        Row: {
          amount_cents: number;
          client_id: string;
          created_at: string;
          expires_at: string;
          id: string;
          reason: string;
          source_job_id: string | null;
          used_at: string | null;
          used_job_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          amount_cents: number;
          client_id: string;
          created_at?: string;
          expires_at: string;
          id?: string;
          reason: string;
          source_job_id?: string | null;
          used_at?: string | null;
          used_job_id?: string | null;
        };
        Update: {
          amount_cents?: number;
          client_id?: string;
          created_at?: string;
          expires_at?: string;
          id?: string;
          reason?: string;
          source_job_id?: string | null;
          used_at?: string | null;
          used_job_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'client_coupons_client_id_fkey';
            columns: ['client_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'client_coupons_source_job_id_fkey';
            columns: ['source_job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'client_coupons_used_job_id_fkey';
            columns: ['used_job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
        ];
      };
      crm_notes: {
        Row: {
          author_id: string;
          body: string;
          created_at: string;
          done_at: string | null;
          done_by: string | null;
          follow_up_at: string | null;
          id: string;
          kind: string;
          profile_id: string;
        };
        ComputedFields: never;
        Insert: {
          author_id: string;
          body: string;
          created_at?: string;
          done_at?: string | null;
          done_by?: string | null;
          follow_up_at?: string | null;
          id?: string;
          kind?: string;
          profile_id: string;
        };
        Update: {
          author_id?: string;
          body?: string;
          created_at?: string;
          done_at?: string | null;
          done_by?: string | null;
          follow_up_at?: string | null;
          id?: string;
          kind?: string;
          profile_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'crm_notes_author_id_fkey';
            columns: ['author_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'crm_notes_done_by_fkey';
            columns: ['done_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'crm_notes_profile_id_fkey';
            columns: ['profile_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      document_access_log: {
        Row: {
          document_id: string;
          id: number;
          viewed_at: string;
          viewer_id: string;
        };
        ComputedFields: never;
        Insert: {
          document_id: string;
          id?: never;
          viewed_at?: string;
          viewer_id: string;
        };
        Update: {
          document_id?: string;
          id?: never;
          viewed_at?: string;
          viewer_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'document_access_log_viewer_id_fkey';
            columns: ['viewer_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      job_messages: {
        Row: {
          body: string;
          created_at: string;
          id: number;
          job_id: string;
          sender_id: string;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          created_at?: string;
          id?: never;
          job_id: string;
          sender_id?: string;
        };
        Update: {
          body?: string;
          created_at?: string;
          id?: never;
          job_id?: string;
          sender_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'job_messages_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'job_messages_sender_id_fkey';
            columns: ['sender_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      job_supervisions: {
        Row: {
          arrival_ok: boolean | null;
          created_at: string;
          id: string;
          job_id: string;
          note: string | null;
          pro_id: string;
          reason: string;
          reviewed_at: string | null;
          reviewed_by: string | null;
          safety_ok: boolean | null;
          scope_ok: boolean | null;
          status: string;
          treatment_ok: boolean | null;
        };
        ComputedFields: never;
        Insert: {
          arrival_ok?: boolean | null;
          created_at?: string;
          id?: string;
          job_id: string;
          note?: string | null;
          pro_id: string;
          reason: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          safety_ok?: boolean | null;
          scope_ok?: boolean | null;
          status?: string;
          treatment_ok?: boolean | null;
        };
        Update: {
          arrival_ok?: boolean | null;
          created_at?: string;
          id?: string;
          job_id?: string;
          note?: string | null;
          pro_id?: string;
          reason?: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          safety_ok?: boolean | null;
          scope_ok?: boolean | null;
          status?: string;
          treatment_ok?: boolean | null;
        };
        Relationships: [
          {
            foreignKeyName: 'job_supervisions_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'job_supervisions_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'job_supervisions_reviewed_by_fkey';
            columns: ['reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      job_tracks: {
        Row: {
          id: number;
          job_id: string;
          point: unknown;
          recorded_at: string;
        };
        ComputedFields: never;
        Insert: {
          id?: never;
          job_id: string;
          point: unknown;
          recorded_at?: string;
        };
        Update: {
          id?: never;
          job_id?: string;
          point?: unknown;
          recorded_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'job_tracks_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
        ];
      };
      job_work_photos: {
        Row: {
          created_at: string;
          id: string;
          job_id: string;
          kind: string;
          portfolio_allowed: boolean;
          portfolio_changed_at: string | null;
          storage_path: string;
          uploaded_by: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          job_id: string;
          kind: string;
          portfolio_allowed?: boolean;
          portfolio_changed_at?: string | null;
          storage_path: string;
          uploaded_by?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          job_id?: string;
          kind?: string;
          portfolio_allowed?: boolean;
          portfolio_changed_at?: string | null;
          storage_path?: string;
          uploaded_by?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'job_work_photos_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'job_work_photos_uploaded_by_fkey';
            columns: ['uploaded_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      jobs: {
        Row: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        ComputedFields: never;
        Insert: {
          accepted_offer_id?: string | null;
          approx_point: unknown;
          arrival_failed_attempts?: number;
          arrival_locked_until?: string | null;
          arrived_at?: string | null;
          assigned_at?: string | null;
          cancel_reason?: string | null;
          cancelled_at?: string | null;
          cancelled_by?: string | null;
          city_slug?: string;
          client_id?: string;
          commission_rate_bps?: number | null;
          confirmed_at?: string | null;
          coupon_discount_cents?: number;
          coupon_id?: string | null;
          created_at?: string;
          currency_code?: string;
          description: string;
          diagnostic_visit?: boolean;
          exact_address: string;
          final_price_cents?: number | null;
          final_proposed_cents?: number | null;
          finished_at?: string | null;
          id?: string;
          labor_cents?: number | null;
          materials_cents?: number;
          materials_items?: NonNullable<Json>;
          materials_provided_by?: Database['public']['Enums']['materials_provider'];
          materials_receipt_path?: string | null;
          offered_price_cents: number;
          photos?: string[];
          points_discount_cents?: number;
          points_redeemed?: number;
          pricing_unit?: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at?: string | null;
          quote_version?: number;
          reeval_answered_at?: string | null;
          reeval_items?: Json | null;
          reeval_labor_cents?: number | null;
          reeval_materials_by?: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents?: number | null;
          reeval_proposed_at?: string | null;
          reeval_receipt_path?: string | null;
          schedule_kind?: string;
          schedule_reminded_at?: string | null;
          scheduled_for?: string | null;
          security_code?: string | null;
          specialty_id?: number | null;
          started_at?: string | null;
          status?: Database['public']['Enums']['job_status'];
          total_cents?: never;
          trade_id: number;
          transport_cents?: number;
          units?: number;
          updated_at?: string;
          video_path?: string | null;
          video_seconds?: number | null;
          video_uploaded_at?: string | null;
          visit_cents?: number;
          visit_fee_cents?: number | null;
        };
        Update: {
          accepted_offer_id?: string | null;
          approx_point?: unknown;
          arrival_failed_attempts?: number;
          arrival_locked_until?: string | null;
          arrived_at?: string | null;
          assigned_at?: string | null;
          cancel_reason?: string | null;
          cancelled_at?: string | null;
          cancelled_by?: string | null;
          city_slug?: string;
          client_id?: string;
          commission_rate_bps?: number | null;
          confirmed_at?: string | null;
          coupon_discount_cents?: number;
          coupon_id?: string | null;
          created_at?: string;
          currency_code?: string;
          description?: string;
          diagnostic_visit?: boolean;
          exact_address?: string;
          final_price_cents?: number | null;
          final_proposed_cents?: number | null;
          finished_at?: string | null;
          id?: string;
          labor_cents?: number | null;
          materials_cents?: number;
          materials_items?: NonNullable<Json>;
          materials_provided_by?: Database['public']['Enums']['materials_provider'];
          materials_receipt_path?: string | null;
          offered_price_cents?: number;
          photos?: string[];
          points_discount_cents?: number;
          points_redeemed?: number;
          pricing_unit?: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at?: string | null;
          quote_version?: number;
          reeval_answered_at?: string | null;
          reeval_items?: Json | null;
          reeval_labor_cents?: number | null;
          reeval_materials_by?: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents?: number | null;
          reeval_proposed_at?: string | null;
          reeval_receipt_path?: string | null;
          schedule_kind?: string;
          schedule_reminded_at?: string | null;
          scheduled_for?: string | null;
          security_code?: string | null;
          specialty_id?: number | null;
          started_at?: string | null;
          status?: Database['public']['Enums']['job_status'];
          total_cents?: never;
          trade_id?: number;
          transport_cents?: number;
          units?: number;
          updated_at?: string;
          video_path?: string | null;
          video_seconds?: number | null;
          video_uploaded_at?: string | null;
          visit_cents?: number;
          visit_fee_cents?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'jobs_accepted_offer_fk';
            columns: ['accepted_offer_id'];
            isOneToOne: false;
            referencedRelation: 'offers';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'jobs_cancelled_by_fkey';
            columns: ['cancelled_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'jobs_client_id_fkey';
            columns: ['client_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'jobs_coupon_id_fkey';
            columns: ['coupon_id'];
            isOneToOne: false;
            referencedRelation: 'client_coupons';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'jobs_specialty_id_fkey';
            columns: ['specialty_id'];
            isOneToOne: false;
            referencedRelation: 'trade_specialties';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'jobs_trade_id_fkey';
            columns: ['trade_id'];
            isOneToOne: false;
            referencedRelation: 'trades';
            referencedColumns: ['id'];
          },
        ];
      };
      materials_catalog: {
        Row: {
          active: boolean;
          brand: string;
          category: Database['public']['Enums']['trade_category'] | null;
          city_slug: string;
          currency_code: string;
          id: string;
          name: string;
          reference_price_cents: number;
          sku: string | null;
          store: string;
          unit: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          brand: string;
          category?: Database['public']['Enums']['trade_category'] | null;
          city_slug?: string;
          currency_code?: string;
          id?: string;
          name: string;
          reference_price_cents: number;
          sku?: string | null;
          store: string;
          unit: string;
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          brand?: string;
          category?: Database['public']['Enums']['trade_category'] | null;
          city_slug?: string;
          currency_code?: string;
          id?: string;
          name?: string;
          reference_price_cents?: number;
          sku?: string | null;
          store?: string;
          unit?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      notification_outbox: {
        Row: {
          attempts: number;
          body: string;
          created_at: string;
          data: NonNullable<Json>;
          error: string | null;
          id: number;
          kind: string;
          sent_at: string | null;
          status: string;
          title: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          attempts?: number;
          body: string;
          created_at?: string;
          data?: NonNullable<Json>;
          error?: string | null;
          id?: never;
          kind: string;
          sent_at?: string | null;
          status?: string;
          title: string;
          user_id: string;
        };
        Update: {
          attempts?: number;
          body?: string;
          created_at?: string;
          data?: NonNullable<Json>;
          error?: string | null;
          id?: never;
          kind?: string;
          sent_at?: string | null;
          status?: string;
          title?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'notification_outbox_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      offers: {
        Row: {
          created_at: string;
          eta_minutes: number | null;
          id: string;
          job_id: string;
          labor_cents: number | null;
          materials_cents: number | null;
          message: string | null;
          price_cents: number;
          pro_id: string;
          status: Database['public']['Enums']['offer_status'];
          transport_cents: number | null;
          visit_cents: number | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          eta_minutes?: number | null;
          id?: string;
          job_id: string;
          labor_cents?: number | null;
          materials_cents?: number | null;
          message?: string | null;
          price_cents: number;
          pro_id?: string;
          status?: Database['public']['Enums']['offer_status'];
          transport_cents?: number | null;
          visit_cents?: number | null;
        };
        Update: {
          created_at?: string;
          eta_minutes?: number | null;
          id?: string;
          job_id?: string;
          labor_cents?: number | null;
          materials_cents?: number | null;
          message?: string | null;
          price_cents?: number;
          pro_id?: string;
          status?: Database['public']['Enums']['offer_status'];
          transport_cents?: number | null;
          visit_cents?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'offers_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'offers_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      payment_proofs: {
        Row: {
          amount_cents: number;
          created_at: string;
          id: string;
          image_path: string;
          method: Database['public']['Enums']['payment_method'];
          operation_code: string;
          professional_id: string;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database['public']['Enums']['payment_proof_status'];
        };
        ComputedFields: never;
        Insert: {
          amount_cents: number;
          created_at?: string;
          id?: string;
          image_path: string;
          method: Database['public']['Enums']['payment_method'];
          operation_code: string;
          professional_id?: string;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database['public']['Enums']['payment_proof_status'];
        };
        Update: {
          amount_cents?: number;
          created_at?: string;
          id?: string;
          image_path?: string;
          method?: Database['public']['Enums']['payment_method'];
          operation_code?: string;
          professional_id?: string;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database['public']['Enums']['payment_proof_status'];
        };
        Relationships: [
          {
            foreignKeyName: 'payment_proofs_professional_id_fkey';
            columns: ['professional_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'payment_proofs_reviewed_by_fkey';
            columns: ['reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      points_entries: {
        Row: {
          balance_after: number;
          created_at: string;
          id: string;
          idempotency_key: string;
          job_id: string | null;
          points: number;
          type: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          balance_after?: number;
          created_at?: string;
          id?: string;
          idempotency_key: string;
          job_id?: string | null;
          points: number;
          type: string;
          user_id: string;
        };
        Update: {
          balance_after?: number;
          created_at?: string;
          id?: string;
          idempotency_key?: string;
          job_id?: string | null;
          points?: number;
          type?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'points_entries_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'points_entries_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      pro_background_checks: {
        Row: {
          pro_trade_id: string;
          result: string;
          reviewed_at: string;
          reviewed_by: string | null;
        };
        ComputedFields: never;
        Insert: {
          pro_trade_id: string;
          result: string;
          reviewed_at?: string;
          reviewed_by?: string | null;
        };
        Update: {
          pro_trade_id?: string;
          result?: string;
          reviewed_at?: string;
          reviewed_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'pro_background_checks_pro_trade_id_fkey';
            columns: ['pro_trade_id'];
            isOneToOne: true;
            referencedRelation: 'pro_trades';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_background_checks_reviewed_by_fkey';
            columns: ['reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      pro_identity: {
        Row: {
          birth_date: string;
          created_at: string;
          dni_number: string;
          pro_id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          birth_date: string;
          created_at?: string;
          dni_number: string;
          pro_id: string;
          updated_at?: string;
        };
        Update: {
          birth_date?: string;
          created_at?: string;
          dni_number?: string;
          pro_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'pro_identity_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: true;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      pro_no_shows: {
        Row: {
          appeal_note: string | null;
          appeal_reviewed_at: string | null;
          appeal_reviewed_by: string | null;
          appeal_status: string | null;
          appeal_text: string | null;
          appealed_at: string | null;
          id: string;
          job_id: string;
          offer_id: string;
          pro_id: string;
          promised_arrival_at: string;
          reported_at: string;
        };
        ComputedFields: never;
        Insert: {
          appeal_note?: string | null;
          appeal_reviewed_at?: string | null;
          appeal_reviewed_by?: string | null;
          appeal_status?: string | null;
          appeal_text?: string | null;
          appealed_at?: string | null;
          id?: string;
          job_id: string;
          offer_id: string;
          pro_id: string;
          promised_arrival_at: string;
          reported_at?: string;
        };
        Update: {
          appeal_note?: string | null;
          appeal_reviewed_at?: string | null;
          appeal_reviewed_by?: string | null;
          appeal_status?: string | null;
          appeal_text?: string | null;
          appealed_at?: string | null;
          id?: string;
          job_id?: string;
          offer_id?: string;
          pro_id?: string;
          promised_arrival_at?: string;
          reported_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'pro_no_shows_appeal_reviewed_by_fkey';
            columns: ['appeal_reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_no_shows_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_no_shows_offer_id_fkey';
            columns: ['offer_id'];
            isOneToOne: true;
            referencedRelation: 'offers';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_no_shows_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      pro_points_entries: {
        Row: {
          created_at: string;
          created_by: string | null;
          id: string;
          idempotency_key: string;
          kind: string;
          points: number;
          pro_id: string;
          reason: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          idempotency_key: string;
          kind: string;
          points: number;
          pro_id: string;
          reason?: string | null;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          idempotency_key?: string;
          kind?: string;
          points?: number;
          pro_id?: string;
          reason?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'pro_points_entries_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_points_entries_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      pro_presence: {
        Row: {
          last_point: unknown;
          online: boolean;
          pro_id: string;
          radius_m: number;
          still_since: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          last_point?: unknown;
          online?: boolean;
          pro_id: string;
          radius_m?: number;
          still_since?: string | null;
          updated_at?: string;
        };
        Update: {
          last_point?: unknown;
          online?: boolean;
          pro_id?: string;
          radius_m?: number;
          still_since?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'pro_presence_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: true;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      pro_trade_events: {
        Row: {
          actor_id: string | null;
          created_at: string;
          from_status: Database['public']['Enums']['pro_trade_status'] | null;
          id: number;
          pro_trade_id: string;
          reason: string | null;
          to_status: Database['public']['Enums']['pro_trade_status'];
        };
        ComputedFields: never;
        Insert: {
          actor_id?: string | null;
          created_at?: string;
          from_status?: Database['public']['Enums']['pro_trade_status'] | null;
          id?: never;
          pro_trade_id: string;
          reason?: string | null;
          to_status: Database['public']['Enums']['pro_trade_status'];
        };
        Update: {
          actor_id?: string | null;
          created_at?: string;
          from_status?: Database['public']['Enums']['pro_trade_status'] | null;
          id?: never;
          pro_trade_id?: string;
          reason?: string | null;
          to_status?: Database['public']['Enums']['pro_trade_status'];
        };
        Relationships: [
          {
            foreignKeyName: 'pro_trade_events_actor_id_fkey';
            columns: ['actor_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_trade_events_pro_trade_id_fkey';
            columns: ['pro_trade_id'];
            isOneToOne: false;
            referencedRelation: 'pro_trades';
            referencedColumns: ['id'];
          },
        ];
      };
      pro_trade_specialties: {
        Row: {
          pro_trade_id: string;
          reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          specialty_id: number;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          pro_trade_id: string;
          reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          specialty_id: number;
          status?: string;
        };
        Update: {
          pro_trade_id?: string;
          reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          specialty_id?: number;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'pro_trade_specialties_pro_trade_id_fkey';
            columns: ['pro_trade_id'];
            isOneToOne: false;
            referencedRelation: 'pro_trades';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_trade_specialties_reviewed_by_fkey';
            columns: ['reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_trade_specialties_specialty_id_fkey';
            columns: ['specialty_id'];
            isOneToOne: false;
            referencedRelation: 'trade_specialties';
            referencedColumns: ['id'];
          },
        ];
      };
      pro_trades: {
        Row: {
          created_at: string;
          good_ratings_count: number;
          id: string;
          pro_id: string;
          reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database['public']['Enums']['pro_trade_status'];
          submitted_at: string | null;
          trade_id: number;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          good_ratings_count?: number;
          id?: string;
          pro_id?: string;
          reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database['public']['Enums']['pro_trade_status'];
          submitted_at?: string | null;
          trade_id: number;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          good_ratings_count?: number;
          id?: string;
          pro_id?: string;
          reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database['public']['Enums']['pro_trade_status'];
          submitted_at?: string | null;
          trade_id?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'pro_trades_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_trades_reviewed_by_fkey';
            columns: ['reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'pro_trades_trade_id_fkey';
            columns: ['trade_id'];
            isOneToOne: false;
            referencedRelation: 'trades';
            referencedColumns: ['id'];
          },
        ];
      };
      profiles: {
        Row: {
          active_role: Database['public']['Enums']['user_role'];
          avatar_url: string | null;
          city_slug: string;
          created_at: string;
          deleted_at: string | null;
          full_name: string | null;
          id: string;
          phone: string | null;
          suspended_at: string | null;
          suspended_reason: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active_role?: Database['public']['Enums']['user_role'];
          avatar_url?: string | null;
          city_slug?: string;
          created_at?: string;
          deleted_at?: string | null;
          full_name?: string | null;
          id: string;
          phone?: string | null;
          suspended_at?: string | null;
          suspended_reason?: string | null;
          updated_at?: string;
        };
        Update: {
          active_role?: Database['public']['Enums']['user_role'];
          avatar_url?: string | null;
          city_slug?: string;
          created_at?: string;
          deleted_at?: string | null;
          full_name?: string | null;
          id?: string;
          phone?: string | null;
          suspended_at?: string | null;
          suspended_reason?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      push_tokens: {
        Row: {
          platform: string;
          token: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          platform: string;
          token: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          platform?: string;
          token?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'push_tokens_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      quote_acceptances: {
        Row: {
          accepted_at: string;
          accepted_by: string;
          id: string;
          job_id: string;
          labor_cents: number;
          materials_cents: number;
          offer_id: string | null;
          source: string;
          terms_version: string;
          total_cents: number;
          transport_cents: number;
          version: number;
          visit_cents: number;
        };
        ComputedFields: never;
        Insert: {
          accepted_at?: string;
          accepted_by: string;
          id?: string;
          job_id: string;
          labor_cents: number;
          materials_cents: number;
          offer_id?: string | null;
          source: string;
          terms_version: string;
          total_cents: number;
          transport_cents: number;
          version: number;
          visit_cents: number;
        };
        Update: {
          accepted_at?: string;
          accepted_by?: string;
          id?: string;
          job_id?: string;
          labor_cents?: number;
          materials_cents?: number;
          offer_id?: string | null;
          source?: string;
          terms_version?: string;
          total_cents?: number;
          transport_cents?: number;
          version?: number;
          visit_cents?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'quote_acceptances_accepted_by_fkey';
            columns: ['accepted_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'quote_acceptances_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'quote_acceptances_offer_id_fkey';
            columns: ['offer_id'];
            isOneToOne: false;
            referencedRelation: 'offers';
            referencedColumns: ['id'];
          },
        ];
      };
      ratings: {
        Row: {
          comment: string | null;
          created_at: string;
          from_id: string;
          id: string;
          job_id: string;
          payment_method_used: string | null;
          stars: number;
          tags: string[];
          to_id: string;
        };
        ComputedFields: never;
        Insert: {
          comment?: string | null;
          created_at?: string;
          from_id?: string;
          id?: string;
          job_id: string;
          payment_method_used?: string | null;
          stars: number;
          tags?: string[];
          to_id: string;
        };
        Update: {
          comment?: string | null;
          created_at?: string;
          from_id?: string;
          id?: string;
          job_id?: string;
          payment_method_used?: string | null;
          stars?: number;
          tags?: string[];
          to_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'ratings_from_id_fkey';
            columns: ['from_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'ratings_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'ratings_to_id_fkey';
            columns: ['to_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      settings: {
        Row: {
          key: string;
          scope: string;
          updated_at: string;
          value: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          key: string;
          scope?: string;
          updated_at?: string;
          value: NonNullable<Json>;
        };
        Update: {
          key?: string;
          scope?: string;
          updated_at?: string;
          value?: NonNullable<Json>;
        };
        Relationships: [];
      };
      sos_alerts: {
        Row: {
          closed_at: string | null;
          closed_by: string | null;
          id: string;
          job_id: string | null;
          last_point: unknown;
          last_point_at: string | null;
          note: string | null;
          opened_at: string;
          status: Database['public']['Enums']['sos_status'];
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          closed_at?: string | null;
          closed_by?: string | null;
          id?: string;
          job_id?: string | null;
          last_point?: unknown;
          last_point_at?: string | null;
          note?: string | null;
          opened_at?: string;
          status?: Database['public']['Enums']['sos_status'];
          user_id?: string;
        };
        Update: {
          closed_at?: string | null;
          closed_by?: string | null;
          id?: string;
          job_id?: string | null;
          last_point?: unknown;
          last_point_at?: string | null;
          note?: string | null;
          opened_at?: string;
          status?: Database['public']['Enums']['sos_status'];
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'sos_alerts_closed_by_fkey';
            columns: ['closed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'sos_alerts_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'sos_alerts_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      specialty_requests: {
        Row: {
          created_at: string;
          id: string;
          name: string;
          pro_id: string;
          pro_trade_id: string;
          reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          specialty_id: number | null;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          name: string;
          pro_id: string;
          pro_trade_id: string;
          reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          specialty_id?: number | null;
          status?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          name?: string;
          pro_id?: string;
          pro_trade_id?: string;
          reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          specialty_id?: number | null;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'specialty_requests_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'specialty_requests_pro_trade_id_fkey';
            columns: ['pro_trade_id'];
            isOneToOne: false;
            referencedRelation: 'pro_trades';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'specialty_requests_reviewed_by_fkey';
            columns: ['reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'specialty_requests_specialty_id_fkey';
            columns: ['specialty_id'];
            isOneToOne: false;
            referencedRelation: 'trade_specialties';
            referencedColumns: ['id'];
          },
        ];
      };
      support_tickets: {
        Row: {
          body: string;
          category: string;
          created_at: string;
          id: string;
          job_id: string | null;
          replied_at: string | null;
          replied_by: string | null;
          staff_reply: string | null;
          status: string;
          subject: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          category: string;
          created_at?: string;
          id?: string;
          job_id?: string | null;
          replied_at?: string | null;
          replied_by?: string | null;
          staff_reply?: string | null;
          status?: string;
          subject: string;
          user_id?: string;
        };
        Update: {
          body?: string;
          category?: string;
          created_at?: string;
          id?: string;
          job_id?: string | null;
          replied_at?: string | null;
          replied_by?: string | null;
          staff_reply?: string | null;
          status?: string;
          subject?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'support_tickets_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'support_tickets_replied_by_fkey';
            columns: ['replied_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'support_tickets_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      trade_rate_cards: {
        Row: {
          city_slug: string;
          currency_code: string;
          id: number;
          label: string;
          max_cents: number;
          min_cents: number;
          suggested_cents: number;
          trade_id: number;
          unit: Database['public']['Enums']['pricing_unit'];
          updated_at: string;
          visit_fee_cents: number | null;
        };
        ComputedFields: never;
        Insert: {
          city_slug?: string;
          currency_code?: string;
          id?: never;
          label: string;
          max_cents: number;
          min_cents: number;
          suggested_cents: number;
          trade_id: number;
          unit: Database['public']['Enums']['pricing_unit'];
          updated_at?: string;
          visit_fee_cents?: number | null;
        };
        Update: {
          city_slug?: string;
          currency_code?: string;
          id?: never;
          label?: string;
          max_cents?: number;
          min_cents?: number;
          suggested_cents?: number;
          trade_id?: number;
          unit?: Database['public']['Enums']['pricing_unit'];
          updated_at?: string;
          visit_fee_cents?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'trade_rate_cards_trade_id_fkey';
            columns: ['trade_id'];
            isOneToOne: false;
            referencedRelation: 'trades';
            referencedColumns: ['id'];
          },
        ];
      };
      trade_specialties: {
        Row: {
          active: boolean;
          id: number;
          name: string;
          requires_review: boolean;
          search_terms: string;
          slug: string;
          sort_order: number;
          trade_id: number;
          updated_at: string;
          updated_by: string | null;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          id?: never;
          name: string;
          requires_review?: boolean;
          search_terms?: string;
          slug: string;
          sort_order?: number;
          trade_id: number;
          updated_at?: string;
          updated_by?: string | null;
        };
        Update: {
          active?: boolean;
          id?: never;
          name?: string;
          requires_review?: boolean;
          search_terms?: string;
          slug?: string;
          sort_order?: number;
          trade_id?: number;
          updated_at?: string;
          updated_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'trade_specialties_trade_id_fkey';
            columns: ['trade_id'];
            isOneToOne: false;
            referencedRelation: 'trades';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'trade_specialties_updated_by_fkey';
            columns: ['updated_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      trades: {
        Row: {
          active: boolean;
          category: Database['public']['Enums']['trade_category'];
          id: number;
          name: string;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          pro_name: string;
          risk_level: string;
          slug: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          category?: Database['public']['Enums']['trade_category'];
          id?: never;
          name: string;
          pricing_unit?: Database['public']['Enums']['pricing_unit'];
          pro_name?: string;
          risk_level?: string;
          slug: string;
        };
        Update: {
          active?: boolean;
          category?: Database['public']['Enums']['trade_category'];
          id?: never;
          name?: string;
          pricing_unit?: Database['public']['Enums']['pricing_unit'];
          pro_name?: string;
          risk_level?: string;
          slug?: string;
        };
        Relationships: [];
      };
      training_attendance: {
        Row: {
          attended_at: string;
          certificate_no: string | null;
          code_id: string;
          passed_at: string | null;
          pro_id: string;
          quiz_attempts: number;
          quiz_score: number | null;
          training_id: string;
        };
        ComputedFields: never;
        Insert: {
          attended_at?: string;
          certificate_no?: string | null;
          code_id: string;
          passed_at?: string | null;
          pro_id: string;
          quiz_attempts?: number;
          quiz_score?: number | null;
          training_id: string;
        };
        Update: {
          attended_at?: string;
          certificate_no?: string | null;
          code_id?: string;
          passed_at?: string | null;
          pro_id?: string;
          quiz_attempts?: number;
          quiz_score?: number | null;
          training_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'training_attendance_code_id_fkey';
            columns: ['code_id'];
            isOneToOne: true;
            referencedRelation: 'training_codes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'training_attendance_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'training_attendance_training_id_fkey';
            columns: ['training_id'];
            isOneToOne: false;
            referencedRelation: 'trainings';
            referencedColumns: ['id'];
          },
        ];
      };
      training_codes: {
        Row: {
          code: string;
          created_at: string;
          id: string;
          training_id: string;
          used_at: string | null;
          used_by: string | null;
        };
        ComputedFields: never;
        Insert: {
          code: string;
          created_at?: string;
          id?: string;
          training_id: string;
          used_at?: string | null;
          used_by?: string | null;
        };
        Update: {
          code?: string;
          created_at?: string;
          id?: string;
          training_id?: string;
          used_at?: string | null;
          used_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'training_codes_training_id_fkey';
            columns: ['training_id'];
            isOneToOne: false;
            referencedRelation: 'trainings';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'training_codes_used_by_fkey';
            columns: ['used_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      trainings: {
        Row: {
          cancelled_at: string | null;
          city_slug: string;
          created_at: string;
          created_by: string;
          description: string | null;
          id: string;
          pass_pct: number;
          place: string;
          points: number;
          quiz: NonNullable<Json>;
          starts_at: string;
          title: string;
          trade_id: number | null;
        };
        ComputedFields: never;
        Insert: {
          cancelled_at?: string | null;
          city_slug: string;
          created_at?: string;
          created_by: string;
          description?: string | null;
          id?: string;
          pass_pct?: number;
          place: string;
          points?: number;
          quiz?: NonNullable<Json>;
          starts_at: string;
          title: string;
          trade_id?: number | null;
        };
        Update: {
          cancelled_at?: string | null;
          city_slug?: string;
          created_at?: string;
          created_by?: string;
          description?: string | null;
          id?: string;
          pass_pct?: number;
          place?: string;
          points?: number;
          quiz?: NonNullable<Json>;
          starts_at?: string;
          title?: string;
          trade_id?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'trainings_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'trainings_trade_id_fkey';
            columns: ['trade_id'];
            isOneToOne: false;
            referencedRelation: 'trades';
            referencedColumns: ['id'];
          },
        ];
      };
      trusted_contacts: {
        Row: {
          created_at: string;
          id: string;
          name: string;
          phone: string;
          relation: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          name: string;
          phone: string;
          relation?: string | null;
          user_id?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          name?: string;
          phone?: string;
          relation?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'trusted_contacts_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      user_blocks: {
        Row: {
          blocked_id: string;
          blocker_id: string;
          created_at: string;
        };
        ComputedFields: never;
        Insert: {
          blocked_id: string;
          blocker_id: string;
          created_at?: string;
        };
        Update: {
          blocked_id?: string;
          blocker_id?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_blocks_blocked_id_fkey';
            columns: ['blocked_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_blocks_blocker_id_fkey';
            columns: ['blocker_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      user_devices: {
        Row: {
          device_hash: string;
          first_seen_at: string;
          last_seen_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          device_hash: string;
          first_seen_at?: string;
          last_seen_at?: string;
          user_id: string;
        };
        Update: {
          device_hash?: string;
          first_seen_at?: string;
          last_seen_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_devices_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      user_reports: {
        Row: {
          created_at: string;
          details: string | null;
          id: string;
          job_id: string | null;
          note: string | null;
          reason: string;
          reported_id: string;
          reporter_id: string;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          details?: string | null;
          id?: string;
          job_id?: string | null;
          note?: string | null;
          reason: string;
          reported_id: string;
          reporter_id: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: string;
        };
        Update: {
          created_at?: string;
          details?: string | null;
          id?: string;
          job_id?: string | null;
          note?: string | null;
          reason?: string;
          reported_id?: string;
          reporter_id?: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_reports_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_reports_reported_id_fkey';
            columns: ['reported_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_reports_reporter_id_fkey';
            columns: ['reporter_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_reports_reviewed_by_fkey';
            columns: ['reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      verification_documents: {
        Row: {
          created_at: string;
          description: string | null;
          duration_seconds: number | null;
          id: string;
          kind: Database['public']['Enums']['verification_document_kind'];
          pro_id: string;
          pro_trade_id: string | null;
          storage_path: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description?: string | null;
          duration_seconds?: number | null;
          id?: string;
          kind: Database['public']['Enums']['verification_document_kind'];
          pro_id: string;
          pro_trade_id?: string | null;
          storage_path: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          duration_seconds?: number | null;
          id?: string;
          kind?: Database['public']['Enums']['verification_document_kind'];
          pro_id?: string;
          pro_trade_id?: string | null;
          storage_path?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'verification_documents_pro_id_fkey';
            columns: ['pro_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'verification_documents_pro_trade_id_fkey';
            columns: ['pro_trade_id'];
            isOneToOne: false;
            referencedRelation: 'pro_trades';
            referencedColumns: ['id'];
          },
        ];
      };
      wallet_entries: {
        Row: {
          amount_cents: number;
          balance_after_cents: number;
          created_at: string;
          created_by: string | null;
          external_ref: string | null;
          id: string;
          idempotency_key: string;
          job_id: string | null;
          professional_id: string;
          type: Database['public']['Enums']['wallet_entry_type'];
        };
        ComputedFields: never;
        Insert: {
          amount_cents: number;
          balance_after_cents?: number;
          created_at?: string;
          created_by?: string | null;
          external_ref?: string | null;
          id?: string;
          idempotency_key: string;
          job_id?: string | null;
          professional_id: string;
          type: Database['public']['Enums']['wallet_entry_type'];
        };
        Update: {
          amount_cents?: number;
          balance_after_cents?: number;
          created_at?: string;
          created_by?: string | null;
          external_ref?: string | null;
          id?: string;
          idempotency_key?: string;
          job_id?: string | null;
          professional_id?: string;
          type?: Database['public']['Enums']['wallet_entry_type'];
        };
        Relationships: [
          {
            foreignKeyName: 'wallet_entries_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'wallet_entries_job_id_fkey';
            columns: ['job_id'];
            isOneToOne: false;
            referencedRelation: 'jobs';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'wallet_entries_professional_id_fkey';
            columns: ['professional_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      accept_offer: {
        Args: { p_offer: string };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      admin_blacklist_person: {
        Args: { p_days: number; p_profile: string; p_reason: string };
        Returns: {
          appeal_note: string | null;
          appeal_reviewed_at: string | null;
          appeal_reviewed_by: string | null;
          appeal_status: string | null;
          appeal_text: string | null;
          appealed_at: string | null;
          created_at: string;
          created_by: string;
          device_hashes: string[];
          dni_number: string | null;
          id: string;
          lift_note: string | null;
          lifted_at: string | null;
          lifted_by: string | null;
          profile_id: string | null;
          reason: string;
          until: string | null;
        };
        SetofOptions: {
          from: '*';
          to: 'blacklist_entries';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      admin_lift_blacklist: {
        Args: { p_entry: string; p_note: string };
        Returns: {
          appeal_note: string | null;
          appeal_reviewed_at: string | null;
          appeal_reviewed_by: string | null;
          appeal_status: string | null;
          appeal_text: string | null;
          appealed_at: string | null;
          created_at: string;
          created_by: string;
          device_hashes: string[];
          dni_number: string | null;
          id: string;
          lift_note: string | null;
          lifted_at: string | null;
          lifted_by: string | null;
          profile_id: string | null;
          reason: string;
          until: string | null;
        };
        SetofOptions: {
          from: '*';
          to: 'blacklist_entries';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      admin_reverse_entry: {
        Args: { p_entry: string; p_note: string };
        Returns: {
          amount_cents: number;
          balance_after_cents: number;
          created_at: string;
          created_by: string | null;
          external_ref: string | null;
          id: string;
          idempotency_key: string;
          job_id: string | null;
          professional_id: string;
          type: Database['public']['Enums']['wallet_entry_type'];
        };
        SetofOptions: {
          from: '*';
          to: 'wallet_entries';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      admin_search: {
        Args: { p_query: string };
        Returns: {
          created_at: string;
          id: string;
          kind: string;
          subtitle: string;
          title: string;
        }[];
      };
      admin_set_suspension: {
        Args: { p_reason: string; p_suspend: boolean; p_user: string };
        Returns: undefined;
      };
      answer_reevaluation: {
        Args: { p_approve: boolean; p_job: string };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      appeal_blacklist: { Args: { p_entry: string; p_text: string }; Returns: undefined };
      appeal_no_show: {
        Args: { p_no_show: string; p_text: string };
        Returns: {
          appeal_note: string | null;
          appeal_reviewed_at: string | null;
          appeal_reviewed_by: string | null;
          appeal_status: string | null;
          appeal_text: string | null;
          appealed_at: string | null;
          id: string;
          job_id: string;
          offer_id: string;
          pro_id: string;
          promised_arrival_at: string;
          reported_at: string;
        };
        SetofOptions: {
          from: '*';
          to: 'pro_no_shows';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      apply_coupon: {
        Args: { p_coupon: string; p_job: string };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      apply_points: {
        Args: { p_job: string; p_points: number };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      arrive: {
        Args: { p_code: string; p_job: string };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      attach_job_video: {
        Args: { p_job: string; p_path: string; p_seconds: number };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      block_user: { Args: { p_user: string }; Returns: undefined };
      bypass_queue: {
        Args: Record<PropertyKey, never>;
        Returns: {
          detected_at: string;
          distance_m: number;
          id: string;
          job_description: string;
          job_id: string;
          minutes_on_site: number;
          pro_id: string;
          pro_name: string;
          pro_suspended: boolean;
          status: Database['public']['Enums']['bypass_status'];
          week_count: number;
        }[];
      };
      cancel_service: {
        Args: { p_job: string; p_reason: string };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      cancel_training: { Args: { p_training: string }; Returns: undefined };
      claims_queue: {
        Args: Record<PropertyKey, never>;
        Returns: {
          client_name: string;
          created_at: string;
          description: string;
          id: string;
          identity_docs: Json;
          job_description: string;
          pro_id: string;
          pro_name: string;
          pro_phone: string;
          status: string;
        }[];
      };
      confirm_job: {
        Args: { p_approve?: boolean; p_job: string };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      create_training: {
        Args: {
          p_city: string;
          p_description: string;
          p_pass_pct: number;
          p_place: string;
          p_points: number;
          p_quiz: Json;
          p_starts_at: string;
          p_title: string;
          p_trade: number;
        };
        Returns: {
          cancelled_at: string | null;
          city_slug: string;
          created_at: string;
          created_by: string;
          description: string | null;
          id: string;
          pass_pct: number;
          place: string;
          points: number;
          quiz: NonNullable<Json>;
          starts_at: string;
          title: string;
          trade_id: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'trainings';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      create_training_codes: {
        Args: { p_count: number; p_training: string };
        Returns: {
          code: string;
          created_at: string;
          id: string;
          training_id: string;
          used_at: string | null;
          used_by: string | null;
        }[];
        SetofOptions: {
          from: '*';
          to: 'training_codes';
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
      crm_add_note: {
        Args: { p_body: string; p_follow_up_at?: string; p_kind?: string; p_profile: string };
        Returns: string;
      };
      crm_complete_follow_up: { Args: { p_note: string }; Returns: undefined };
      crm_dashboard: { Args: Record<PropertyKey, never>; Returns: Json };
      crm_follow_ups: {
        Args: Record<PropertyKey, never>;
        Returns: {
          author: string;
          body: string;
          follow_up_at: string;
          full_name: string;
          id: string;
          profile_id: string;
        }[];
      };
      crm_people: {
        Args: { p_limit?: number; p_query?: string; p_role?: string };
        Returns: {
          created_at: string;
          deleted: boolean;
          email: string;
          full_name: string;
          id: string;
          is_pro: boolean;
          jobs_count: number;
          open_follow_ups: number;
          phone: string;
          rating_avg: number;
          rating_count: number;
          staff_role: string;
          suspended: boolean;
          trades_approved: number;
          trades_pending: number;
        }[];
      };
      crm_person: { Args: { p_profile: string }; Returns: Json };
      delete_my_account: { Args: Record<PropertyKey, never>; Returns: undefined };
      diagnostic_visit_fee: { Args: Record<PropertyKey, never>; Returns: number };
      file_claim: {
        Args: { p_description: string; p_job: string };
        Returns: {
          client_id: string;
          created_at: string;
          description: string;
          id: string;
          job_id: string;
          pro_id: string;
          resolution: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          status: string;
        };
        SetofOptions: {
          from: '*';
          to: 'claims';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      finish_job: {
        Args: { p_final_cents?: number; p_job: string };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      hook_before_user_created: { Args: { event: Json }; Returns: Json };
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
      is_staff: { Args: Record<PropertyKey, never>; Returns: boolean };
      job_caution: { Args: { p_job: string }; Returns: boolean };
      job_counterpart: {
        Args: { p_job: string };
        Returns: {
          id: string;
          name: string;
          phone: string;
          rating: number;
        }[];
      };
      job_counterpart_phone: { Args: { p_job: string }; Returns: string };
      job_exact_address: { Args: { p_job: string }; Returns: string };
      job_live_location: {
        Args: { p_job: string };
        Returns: {
          distance_m: number;
          latitude: number;
          longitude: number;
          recorded_at: string;
        }[];
      };
      job_offers: {
        Args: { p_job: string };
        Returns: {
          avatar_url: string;
          created_at: string;
          distance_m: number;
          eta_minutes: number;
          id: string;
          jobs_done: number;
          labor_cents: number;
          level: string;
          materials_cents: number;
          message: string;
          price_cents: number;
          pro_id: string;
          pro_name: string;
          rating_avg: number;
          status: Database['public']['Enums']['offer_status'];
          transport_cents: number;
          visit_cents: number;
        }[];
      };
      job_receipt: { Args: { p_job: string }; Returns: Json };
      job_security_code: { Args: { p_job: string }; Returns: string };
      log_document_access: { Args: { p_document: string }; Returns: string };
      my_account: {
        Args: Record<PropertyKey, never>;
        Returns: {
          active_role: Database['public']['Enums']['user_role'];
          avatar_url: string;
          full_name: string;
          has_pro_trades: boolean;
          id: string;
          phone: string;
          staff_role: string;
        }[];
      };
      my_points: { Args: Record<PropertyKey, never>; Returns: number };
      my_reliability: {
        Args: Record<PropertyKey, never>;
        Returns: {
          no_shows: number;
          paused: boolean;
          strikes_limit: number;
          window_days: number;
        }[];
      };
      my_reputation: {
        Args: Record<PropertyKey, never>;
        Returns: {
          complaints: number;
          level: string;
          next_at: number;
          next_level: string;
          points: number;
          progress: number;
          rating_avg: number;
          rating_visible_from: number;
          ratings_count: number;
        }[];
      };
      my_restriction: {
        Args: Record<PropertyKey, never>;
        Returns: {
          appeal_note: string;
          appeal_status: string;
          appealed_at: string;
          created_at: string;
          id: string;
          reason: string;
          until: string;
        }[];
      };
      my_verification: {
        Args: Record<PropertyKey, never>;
        Returns: {
          identity_missing: string[];
          identity_verified: boolean;
        }[];
      };
      nearby_jobs: {
        Args: Record<PropertyKey, never>;
        Returns: {
          caution: boolean;
          client_name: string;
          client_rating: number;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          distance_m: number;
          id: string;
          my_offer_id: string;
          my_offer_price_cents: number;
          my_offer_status: Database['public']['Enums']['offer_status'];
          offered_price_cents: number;
          photos: string[];
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          schedule_kind: string;
          scheduled_for: string;
          specialty_name: string;
          trade_id: number;
          trade_name: string;
          units: number;
          video_expires_at: string;
          video_path: string;
          video_seconds: number;
        }[];
      };
      nearby_pros_summary: {
        Args: { p_point: unknown; p_radius_m?: number };
        Returns: {
          nearest_m: number;
          pros: number;
          trade_id: number;
        }[];
      };
      ops_health: { Args: Record<PropertyKey, never>; Returns: Json };
      outbox_mark_failed: { Args: { p_error: string; p_ids: number[] }; Returns: undefined };
      pilot_metrics: { Args: { p_days?: number }; Returns: Json };
      price_hint: {
        Args: { p_trade: number };
        Returns: {
          high_cents: number;
          low_cents: number;
          samples: number;
        }[];
      };
      pro_debt: {
        Args: { p_pro?: string };
        Returns: {
          balance_cents: number;
          grace_days: number;
          limit_cents: number;
          over_limit_since: string;
          paused: boolean;
          pay_to_reactivate_cents: number;
          pending_cents: number;
        }[];
      };
      pro_portfolio: {
        Args: { p_pro: string };
        Returns: {
          created_at: string;
          kind: string;
          storage_path: string;
        }[];
      };
      pro_profile: {
        Args: { p_pro: string };
        Returns: {
          avatar_url: string;
          full_name: string;
          id: string;
          identity_verified: boolean;
          jobs_done: number;
          level: string;
          rating_avg: number;
          ratings_count: number;
          review_author: string;
          review_comment: string;
          review_stars: number;
          trades: string[];
        }[];
      };
      pro_ranking: {
        Args: { p_limit?: number };
        Returns: {
          is_me: boolean;
          jobs_done: number;
          name: string;
          pro_id: string;
          rank_position: number;
          rating: number;
          score: number;
        }[];
      };
      pro_trade_missing: { Args: { p_pro_trade: string }; Returns: string[] };
      propose_reevaluation: {
        Args: {
          p_items?: Json;
          p_job: string;
          p_labor_cents: number;
          p_materials_by: Database['public']['Enums']['materials_provider'];
          p_receipt_path?: string;
        };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      public_profiles: {
        Args: { p_ids: string[] };
        Returns: {
          avatar_url: string;
          full_name: string;
          id: string;
        }[];
      };
      push_secret_matches: { Args: { p_secret: string }; Returns: boolean };
      redeem_training_code: {
        Args: { p_code: string };
        Returns: {
          attended_at: string;
          certificate_no: string | null;
          code_id: string;
          passed_at: string | null;
          pro_id: string;
          quiz_attempts: number;
          quiz_score: number | null;
          training_id: string;
        };
        SetofOptions: {
          from: '*';
          to: 'training_attendance';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      register_device: { Args: { p_device: string }; Returns: undefined };
      register_push_token: { Args: { p_platform: string; p_token: string }; Returns: undefined };
      reply_ticket: {
        Args: { p_close?: boolean; p_reply: string; p_ticket: string };
        Returns: {
          body: string;
          category: string;
          created_at: string;
          id: string;
          job_id: string | null;
          replied_at: string | null;
          replied_by: string | null;
          staff_reply: string | null;
          status: string;
          subject: string;
          user_id: string;
        };
        SetofOptions: {
          from: '*';
          to: 'support_tickets';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      report_no_show: {
        Args: { p_job: string };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      report_user: {
        Args: {
          p_block?: boolean;
          p_details?: string;
          p_job?: string;
          p_reason: string;
          p_user: string;
        };
        Returns: {
          created_at: string;
          details: string | null;
          id: string;
          job_id: string | null;
          note: string | null;
          reason: string;
          reported_id: string;
          reporter_id: string;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: string;
        };
        SetofOptions: {
          from: '*';
          to: 'user_reports';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      request_specialty: {
        Args: { p_name: string; p_pro_trade: string };
        Returns: {
          created_at: string;
          id: string;
          name: string;
          pro_id: string;
          pro_trade_id: string;
          reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          specialty_id: number | null;
          status: string;
        };
        SetofOptions: {
          from: '*';
          to: 'specialty_requests';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      resolve_claim: {
        Args: { p_claim: string; p_resolution: string; p_status: string };
        Returns: {
          client_id: string;
          created_at: string;
          description: string;
          id: string;
          job_id: string;
          pro_id: string;
          resolution: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          status: string;
        };
        SetofOptions: {
          from: '*';
          to: 'claims';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      review_blacklist_appeal: {
        Args: { p_accept: boolean; p_entry: string; p_note: string };
        Returns: {
          appeal_note: string | null;
          appeal_reviewed_at: string | null;
          appeal_reviewed_by: string | null;
          appeal_status: string | null;
          appeal_text: string | null;
          appealed_at: string | null;
          created_at: string;
          created_by: string;
          device_hashes: string[];
          dni_number: string | null;
          id: string;
          lift_note: string | null;
          lifted_at: string | null;
          lifted_by: string | null;
          profile_id: string | null;
          reason: string;
          until: string | null;
        };
        SetofOptions: {
          from: '*';
          to: 'blacklist_entries';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      review_bypass: {
        Args: { p_confirm: boolean; p_id: string; p_note: string };
        Returns: {
          detected_at: string;
          distance_m: number;
          id: string;
          job_id: string;
          minutes_on_site: number;
          note: string | null;
          pro_id: string;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database['public']['Enums']['bypass_status'];
        };
        SetofOptions: {
          from: '*';
          to: 'bypass_suspicions';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      review_no_show_appeal: {
        Args: { p_accept: boolean; p_no_show: string; p_note: string };
        Returns: {
          appeal_note: string | null;
          appeal_reviewed_at: string | null;
          appeal_reviewed_by: string | null;
          appeal_status: string | null;
          appeal_text: string | null;
          appealed_at: string | null;
          id: string;
          job_id: string;
          offer_id: string;
          pro_id: string;
          promised_arrival_at: string;
          reported_at: string;
        };
        SetofOptions: {
          from: '*';
          to: 'pro_no_shows';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      review_payment_proof: {
        Args: { p_approve: boolean; p_note?: string; p_proof: string };
        Returns: {
          amount_cents: number;
          created_at: string;
          id: string;
          image_path: string;
          method: Database['public']['Enums']['payment_method'];
          operation_code: string;
          professional_id: string;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database['public']['Enums']['payment_proof_status'];
        };
        SetofOptions: {
          from: '*';
          to: 'payment_proofs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      review_pro_specialty: {
        Args: { p_decision: string; p_pro_trade: string; p_reason?: string; p_specialty: number };
        Returns: {
          pro_trade_id: string;
          reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          specialty_id: number;
          status: string;
        };
        SetofOptions: {
          from: '*';
          to: 'pro_trade_specialties';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      review_pro_trade: {
        Args: { p_background?: string; p_decision: string; p_pro_trade: string; p_reason?: string };
        Returns: {
          created_at: string;
          good_ratings_count: number;
          id: string;
          pro_id: string;
          reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database['public']['Enums']['pro_trade_status'];
          submitted_at: string | null;
          trade_id: number;
          updated_at: string;
        };
        SetofOptions: {
          from: '*';
          to: 'pro_trades';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      review_report: {
        Args: { p_note: string; p_report: string; p_status: string };
        Returns: {
          created_at: string;
          details: string | null;
          id: string;
          job_id: string | null;
          note: string | null;
          reason: string;
          reported_id: string;
          reporter_id: string;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: string;
        };
        SetofOptions: {
          from: '*';
          to: 'user_reports';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      review_specialty_request: {
        Args: {
          p_decision: string;
          p_name?: string;
          p_reason?: string;
          p_request: string;
          p_requires_review?: boolean;
        };
        Returns: {
          created_at: string;
          id: string;
          name: string;
          pro_id: string;
          pro_trade_id: string;
          reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          specialty_id: number | null;
          status: string;
        };
        SetofOptions: {
          from: '*';
          to: 'specialty_requests';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      review_supervision: {
        Args: {
          p_arrival: boolean;
          p_note: string;
          p_safety: boolean;
          p_scope: boolean;
          p_supervision: string;
          p_treatment: boolean;
        };
        Returns: {
          arrival_ok: boolean | null;
          created_at: string;
          id: string;
          job_id: string;
          note: string | null;
          pro_id: string;
          reason: string;
          reviewed_at: string | null;
          reviewed_by: string | null;
          safety_ok: boolean | null;
          scope_ok: boolean | null;
          status: string;
          treatment_ok: boolean | null;
        };
        SetofOptions: {
          from: '*';
          to: 'job_supervisions';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      save_pro_identity: {
        Args: { p_birth_date: string; p_dni: string };
        Returns: {
          birth_date: string;
          created_at: string;
          dni_number: string;
          pro_id: string;
          updated_at: string;
        };
        SetofOptions: {
          from: '*';
          to: 'pro_identity';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      save_trade_specialty: {
        Args: {
          p_active?: boolean;
          p_id: number;
          p_name: string;
          p_requires_review?: boolean;
          p_search_terms?: string;
          p_sort_order?: number;
          p_trade: number;
        };
        Returns: {
          active: boolean;
          id: number;
          name: string;
          requires_review: boolean;
          search_terms: string;
          slug: string;
          sort_order: number;
          trade_id: number;
          updated_at: string;
          updated_by: string | null;
        };
        SetofOptions: {
          from: '*';
          to: 'trade_specialties';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      send_job_message: { Args: { p_body: string; p_job: string }; Returns: Json };
      set_portfolio_permission: { Args: { p_allowed: boolean; p_job: string }; Returns: number };
      set_pro_trade_specialties: {
        Args: { p_pro_trade: string; p_specialties: number[] };
        Returns: undefined;
      };
      set_staff_role: { Args: { p_role: string; p_user: string }; Returns: undefined };
      sos_close: {
        Args: { p_alert: string; p_note: string };
        Returns: {
          closed_at: string | null;
          closed_by: string | null;
          id: string;
          job_id: string | null;
          last_point: unknown;
          last_point_at: string | null;
          note: string | null;
          opened_at: string;
          status: Database['public']['Enums']['sos_status'];
          user_id: string;
        };
        SetofOptions: {
          from: '*';
          to: 'sos_alerts';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      sos_open: {
        Args: { p_job?: string; p_lat?: number; p_lng?: number };
        Returns: {
          closed_at: string | null;
          closed_by: string | null;
          id: string;
          job_id: string | null;
          last_point: unknown;
          last_point_at: string | null;
          note: string | null;
          opened_at: string;
          status: Database['public']['Enums']['sos_status'];
          user_id: string;
        };
        SetofOptions: {
          from: '*';
          to: 'sos_alerts';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      sos_open_alerts: {
        Args: Record<PropertyKey, never>;
        Returns: {
          id: string;
          job_description: string;
          job_id: string;
          last_point_at: string;
          latitude: number;
          longitude: number;
          opened_at: string;
          user_name: string;
          user_phone: string;
        }[];
      };
      sos_update_location: {
        Args: { p_alert: string; p_lat: number; p_lng: number };
        Returns: undefined;
      };
      start_trip: {
        Args: { p_job: string };
        Returns: {
          accepted_offer_id: string | null;
          approx_point: unknown;
          arrival_failed_attempts: number;
          arrival_locked_until: string | null;
          arrived_at: string | null;
          assigned_at: string | null;
          cancel_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          city_slug: string;
          client_id: string;
          commission_rate_bps: number | null;
          confirmed_at: string | null;
          coupon_discount_cents: number;
          coupon_id: string | null;
          created_at: string;
          currency_code: string;
          description: string;
          diagnostic_visit: boolean;
          exact_address: string;
          final_price_cents: number | null;
          final_proposed_cents: number | null;
          finished_at: string | null;
          id: string;
          labor_cents: number | null;
          materials_cents: number;
          materials_items: NonNullable<Json>;
          materials_provided_by: Database['public']['Enums']['materials_provider'];
          materials_receipt_path: string | null;
          offered_price_cents: number;
          photos: string[];
          points_discount_cents: number;
          points_redeemed: number;
          pricing_unit: Database['public']['Enums']['pricing_unit'];
          promised_arrival_at: string | null;
          quote_version: number;
          reeval_answered_at: string | null;
          reeval_items: Json | null;
          reeval_labor_cents: number | null;
          reeval_materials_by: Database['public']['Enums']['materials_provider'] | null;
          reeval_materials_cents: number | null;
          reeval_proposed_at: string | null;
          reeval_receipt_path: string | null;
          schedule_kind: string;
          schedule_reminded_at: string | null;
          scheduled_for: string | null;
          security_code: string | null;
          specialty_id: number | null;
          started_at: string | null;
          status: Database['public']['Enums']['job_status'];
          total_cents: number | null;
          trade_id: number;
          transport_cents: number;
          units: number;
          updated_at: string;
          video_path: string | null;
          video_seconds: number | null;
          video_uploaded_at: string | null;
          visit_cents: number;
          visit_fee_cents: number | null;
        };
        SetofOptions: {
          from: '*';
          to: 'jobs';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      storage_orphans: {
        Args: { p_min_age?: string };
        Returns: {
          bucket_id: string;
          name: string;
        }[];
      };
      submit_pro_trade: {
        Args: { p_pro_trade: string };
        Returns: {
          created_at: string;
          good_ratings_count: number;
          id: string;
          pro_id: string;
          reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database['public']['Enums']['pro_trade_status'];
          submitted_at: string | null;
          trade_id: number;
          updated_at: string;
        };
        SetofOptions: {
          from: '*';
          to: 'pro_trades';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      submit_training_quiz: {
        Args: { p_answers: number[]; p_training: string };
        Returns: {
          attempts_left: number;
          certificate_no: string;
          passed: boolean;
          points: number;
          score: number;
        }[];
      };
      trade_requirements: {
        Args: { p_trade: number };
        Returns: {
          min_count: number;
          requirement: string;
        }[];
      };
      training_certificate: {
        Args: { p_certificate: string };
        Returns: {
          certificate_no: string;
          city_slug: string;
          passed_at: string;
          points: number;
          pro_name: string;
          score: number;
          starts_at: string;
          title: string;
          trade_name: string;
        }[];
      };
      training_quiz: { Args: { p_training: string }; Returns: Json };
      update_presence: { Args: { p_lat: number; p_lng: number }; Returns: undefined };
      verification_queue: {
        Args: Record<PropertyKey, never>;
        Returns: {
          missing: string[];
          overdue: boolean;
          pro_id: string;
          pro_name: string;
          pro_trade_id: string;
          risk_level: string;
          status: Database['public']['Enums']['pro_trade_status'];
          submitted_at: string;
          trade_name: string;
          waiting_hours: number;
        }[];
      };
      visit_fee_for_job: { Args: { p_job: string }; Returns: number };
      visit_fee_for_trade: { Args: { p_trade: number }; Returns: number };
      wallet_post_entry: {
        Args: {
          p_amount_cents: number;
          p_created_by?: string;
          p_external_ref?: string;
          p_idempotency_key: string;
          p_job?: string;
          p_professional: string;
          p_type: Database['public']['Enums']['wallet_entry_type'];
        };
        Returns: {
          amount_cents: number;
          balance_after_cents: number;
          created_at: string;
          created_by: string | null;
          external_ref: string | null;
          id: string;
          idempotency_key: string;
          job_id: string | null;
          professional_id: string;
          type: Database['public']['Enums']['wallet_entry_type'];
        };
        SetofOptions: {
          from: '*';
          to: 'wallet_entries';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
    };
    Enums: {
      bypass_status: 'open' | 'dismissed' | 'confirmed';
      job_status:
        | 'published'
        | 'with_offers'
        | 'accepted'
        | 'on_the_way'
        | 'at_home'
        | 'price_renegotiated'
        | 'finished'
        | 'confirmed'
        | 'rated'
        | 'cancelled';
      materials_provider: 'client' | 'pro';
      offer_status: 'pending' | 'accepted' | 'rejected' | 'withdrawn' | 'expired' | 'no_show';
      payment_method: 'yape' | 'plin' | 'transfer';
      payment_proof_status: 'pending' | 'approved' | 'rejected';
      pricing_unit: 'job' | 'hour' | 'day';
      pro_trade_status:
        | 'draft'
        | 'submitted'
        | 'in_review'
        | 'needs_info'
        | 'approved_observation'
        | 'approved_full'
        | 'rejected'
        | 'suspended';
      sos_status: 'countdown' | 'open' | 'closed' | 'cancelled';
      trade_category: 'technical' | 'construction' | 'domestic' | 'driver';
      user_role: 'client' | 'pro';
      verification_document_kind:
        | 'dni_front'
        | 'dni_back'
        | 'selfie'
        | 'background'
        | 'work_photo'
        | 'certificate'
        | 'reference'
        | 'quiz'
        | 'driver_license'
        | 'driver_record'
        | 'police_record'
        | 'criminal_record'
        | 'verification_video';
      wallet_entry_type:
        'commission_debit' | 'payment_credit' | 'promo_credit' | 'adjustment' | 'reversal';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes'] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      bypass_status: ['open', 'dismissed', 'confirmed'],
      job_status: [
        'published',
        'with_offers',
        'accepted',
        'on_the_way',
        'at_home',
        'price_renegotiated',
        'finished',
        'confirmed',
        'rated',
        'cancelled',
      ],
      materials_provider: ['client', 'pro'],
      offer_status: ['pending', 'accepted', 'rejected', 'withdrawn', 'expired', 'no_show'],
      payment_method: ['yape', 'plin', 'transfer'],
      payment_proof_status: ['pending', 'approved', 'rejected'],
      pricing_unit: ['job', 'hour', 'day'],
      pro_trade_status: [
        'draft',
        'submitted',
        'in_review',
        'needs_info',
        'approved_observation',
        'approved_full',
        'rejected',
        'suspended',
      ],
      sos_status: ['countdown', 'open', 'closed', 'cancelled'],
      trade_category: ['technical', 'construction', 'domestic', 'driver'],
      user_role: ['client', 'pro'],
      verification_document_kind: [
        'dni_front',
        'dni_back',
        'selfie',
        'background',
        'work_photo',
        'certificate',
        'reference',
        'quiz',
        'driver_license',
        'driver_record',
        'police_record',
        'criminal_record',
        'verification_video',
      ],
      wallet_entry_type: [
        'commission_debit',
        'payment_credit',
        'promo_credit',
        'adjustment',
        'reversal',
      ],
    },
  },
} as const;
