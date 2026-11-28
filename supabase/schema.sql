-- Schema Supabase pour l'application POHPOH

-- 1. Profiles utilisateurs (Élèves & Parents)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  username TEXT NOT NULL,
  email TEXT,
  role TEXT DEFAULT 'student' CHECK (role IN ('student', 'parent')),
  avatar_url TEXT DEFAULT '🦊',
  grade_level TEXT DEFAULT 'CM1',
  stars INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 1,
  hearts INTEGER DEFAULT 5,
  parent_pin TEXT DEFAULT '1234',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Matières (Subjects)
CREATE TABLE IF NOT EXISTS subjects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  bg_gradient TEXT NOT NULL,
  bubble_size TEXT DEFAULT 'md',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Chapitres / Leçons
CREATE TABLE IF NOT EXISTS chapters (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  level INTEGER DEFAULT 1,
  sort_order INTEGER DEFAULT 0,
  questions_count INTEGER DEFAULT 5,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Questions de quiz
CREATE TABLE IF NOT EXISTS quiz_questions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  chapter_id UUID REFERENCES chapters(id) ON DELETE CASCADE NOT NULL,
  question TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_answer INTEGER NOT NULL,
  explanation TEXT,
  hint TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. Progression de l'élève
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE NOT NULL,
  chapter_id UUID REFERENCES chapters(id) ON DELETE CASCADE NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  score INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id, chapter_id)
);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Politiques RLS en lecture publique pour le contenu pédagogique
CREATE POLICY "Public subjects view" ON subjects FOR SELECT USING (true);
CREATE POLICY "Public chapters view" ON chapters FOR SELECT USING (true);
CREATE POLICY "Public questions view" ON quiz_questions FOR SELECT USING (true);

-- Politiques pour les données utilisateur
CREATE POLICY "Users can manage their profile" ON profiles
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage their progress" ON user_progress
  FOR ALL USING (auth.uid() = user_id);

-- Données initiales pour les matières (Seed)
INSERT INTO subjects (slug, title, tagline, icon, color, bg_gradient, bubble_size, sort_order)
VALUES
  ('maths', 'Mathématiques', 'Nombres, calcul mental & géométrie magique !', 'Calculator', '#EF4444', 'from-amber-400 via-rose-500 to-pink-500', 'lg', 1),
  ('francais', 'Français', 'Mots doux, orthographe & contes passionnants', 'BookOpen', '#3B82F6', 'from-sky-400 via-blue-500 to-indigo-600', 'lg', 2),
  ('histoire-geo', 'Histoire & Géo', 'Voyage à travers les époques et la Terre', 'Globe', '#10B981', 'from-emerald-400 via-teal-500 to-cyan-600', 'md', 3),
  ('sciences', 'Sciences', 'Expériences, espace & mystères de la nature', 'Sparkles', '#F59E0B', 'from-yellow-400 via-amber-500 to-orange-500', 'md', 4),
  ('anglais', 'Anglais', 'Hello! Apprends l''anglais en t''amusant', 'Smile', '#8B5CF6', 'from-fuchsia-400 via-purple-500 to-indigo-500', 'sm', 5),
  ('arts', 'Créativité & Jeux', 'Logique, énigmes & défis artistiques', 'Palette', '#EC4899', 'from-pink-400 via-rose-500 to-red-400', 'sm', 6)
ON CONFLICT (slug) DO NOTHING;
