import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL!;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    storageKey: 'family-care-auth',
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Types for database
export type Database = {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string;
          user_id: string;
          phone: string;
          name: string;
          role: 'elderly' | 'family';
          family_id: string | null;
          avatar: string | null;
          created_at: string;
          last_seen: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          phone: string;
          name: string;
          role: 'elderly' | 'family';
          family_id?: string | null;
          avatar?: string | null;
          created_at?: string;
          last_seen?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          phone?: string;
          name?: string;
          role?: 'elderly' | 'family';
          family_id?: string | null;
          avatar?: string | null;
          created_at?: string;
          last_seen?: string | null;
        };
      };
      family_connections: {
        Row: {
          id: string;
          elderly_user_id: string;
          family_user_id: string;
          relationship: string;
          status: 'pending' | 'accepted' | 'declined';
          created_at: string;
        };
        Insert: {
          id?: string;
          elderly_user_id: string;
          family_user_id: string;
          relationship: string;
          status?: 'pending' | 'accepted' | 'declined';
          created_at?: string;
        };
        Update: {
          id?: string;
          elderly_user_id?: string;
          family_user_id?: string;
          relationship?: string;
          status?: 'pending' | 'accepted' | 'declined';
          created_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          sender_id: string;
          receiver_id: string | null;
          family_id: string | null;
          message: string;
          message_type: 'text' | 'quick' | 'system';
          is_group: boolean;
          created_at: string;
          read_at: string | null;
        };
        Insert: {
          id?: string;
          sender_id: string;
          receiver_id?: string | null;
          family_id?: string | null;
          message: string;
          message_type?: 'text' | 'quick' | 'system';
          is_group?: boolean;
          created_at?: string;
          read_at?: string | null;
        };
        Update: {
          id?: string;
          sender_id?: string;
          receiver_id?: string | null;
          family_id?: string | null;
          message?: string;
          message_type?: 'text' | 'quick' | 'system';
          is_group?: boolean;
          created_at?: string;
          read_at?: string | null;
        };
      };
      exercise_records: {
        Row: {
          id: string;
          user_id: string;
          exercise_type: string;
          duration: number;
          completed: boolean;
          fatigue_level: number | null;
          difficulty: string | null;
          date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          exercise_type: string;
          duration: number;
          completed?: boolean;
          fatigue_level?: number | null;
          difficulty?: string | null;
          date: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          exercise_type?: string;
          duration?: number;
          completed?: boolean;
          fatigue_level?: number | null;
          difficulty?: string | null;
          date?: string;
          created_at?: string;
        };
      };
    };
  };
};