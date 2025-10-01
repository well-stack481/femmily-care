export interface User {
  id: string;
  phone: string;
  name: string;
  role: 'elderly' | 'family';
  family_id?: string;
  avatar?: string;
  created_at: string;
  last_seen?: string;
}

export interface Family {
  id: string;
  name: string;
  elderly_user_id: string;
  created_at: string;
  invite_code: string;
}

export interface FamilyMember {
  id: string;
  family_id: string;
  user_id: string;
  role: 'elderly' | 'family';
  joined_at: string;
  user: User;
}

export interface FamilyConnection {
  id: string;
  elderly_user_id: string;
  family_user_id: string;
  relationship: string;
  status: 'pending' | 'accepted' | 'declined';
  created_at: string;
}

export interface ExerciseRecord {
  id: string;
  user_id: string;
  exercise_type: string;
  duration: number;
  completed: boolean;
  fatigue_level?: number;
  difficulty?: string;
  date: string;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  sender_id: string;
  receiver_id?: string;
  family_id: string;
  message: string;
  message_type: 'text' | 'quick' | 'system';
  is_group: boolean;
  created_at: string;
  sender: User;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'exercise' | 'checkup' | 'family' | 'system';
  is_read: boolean;
  created_at: string;
}

export type UserMode = 'elderly' | 'family';
export type HealthView = 'main' | 'week' | 'month';
export type Screen = 
  | 'login' 
  | 'register'
  | 'otp'
  | 'home' 
  | 'exercise'
  | 'exerciseSession'
  | 'fatigueRating'
  | 'health'
  | 'family'
  | 'addFamily'
  | 'individualChat'
  | 'groupChat'
  | 'settings'
  | 'help'
  | 'healthHistory'
  | 'profile';