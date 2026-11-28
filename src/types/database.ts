export interface Profile {
  id: string;
  username: string;
  email?: string;
  avatar_url?: string;
  role: 'student' | 'parent';
  grade_level: string; // ex: 'CE1', 'CE2', 'CM1', 'CM2', '6ème'
  stars: number;
  streak_days: number;
  hearts: number;
  parent_pin?: string;
  created_at: string;
}

export interface Subject {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  color: string; // Tailwind color or hex gradient
  bgGradient: string;
  textColor: string;
  accentColor: string;
  bubbleSize: 'sm' | 'md' | 'lg' | 'xl';
  totalChapters: number;
  completedChapters: number;
  badge?: string;
  chapters?: Chapter[];
}

export interface Chapter {
  id: string;
  subject_id: string;
  title: string;
  description: string;
  level: number;
  unlocked: boolean;
  score?: number;
  questions_count: number;
}

export interface QuizQuestion {
  id: string;
  chapter_id: string;
  question: string;
  options: string[];
  correct_answer: number; // index 0-3
  explanation?: string;
  hint?: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  subject_id: string;
  chapter_id: string;
  completed: boolean;
  score: number;
  updated_at: string;
}
