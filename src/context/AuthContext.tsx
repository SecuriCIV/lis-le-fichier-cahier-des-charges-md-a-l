'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Profile } from '@/types/database';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  role: 'student' | 'parent';
  isLoading: boolean;
  signInStudent: (username: string, avatar: string, grade: string) => Promise<{ success: boolean; error?: string }>;
  signInParent: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUpParent: (email: string, password: string, username: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
  switchRole: (role: 'student' | 'parent') => void;
  verifyParentPin: (pin: string) => boolean;
}

const DEFAULT_STUDENT_PROFILE: Profile = {
  id: 'guest-student-1',
  username: 'Petit Renard Malin',
  avatar_url: '🦊',
  role: 'student',
  grade_level: 'CM1',
  stars: 140,
  streak_days: 4,
  hearts: 5,
  parent_pin: '1234',
  created_at: new Date().toISOString(),
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(DEFAULT_STUDENT_PROFILE);
  const [role, setRole] = useState<'student' | 'parent'>('student');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialisation et récupération de session
  useEffect(() => {
    async function initAuth() {
      if (isSupabaseConfigured) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            setUser(session.user);
            await fetchProfile(session.user.id);
          } else {
            // Utiliser le profil local de secours
            loadLocalProfile();
          }

          // Écouter les changements d'état Supabase
          const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (session?.user) {
              setUser(session.user);
              await fetchProfile(session.user.id);
            } else {
              setUser(null);
              loadLocalProfile();
            }
          });

          return () => {
            subscription.unsubscribe();
          };
        } catch (err) {
          console.warn('Erreur Supabase Auth, repli local:', err);
          loadLocalProfile();
        } finally {
          setIsLoading(false);
        }
      } else {
        loadLocalProfile();
        setIsLoading(false);
      }
    }

    initAuth();
  }, []);

  const loadLocalProfile = () => {
    try {
      const saved = localStorage.getItem('pohpoh_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        setProfile(parsed);
        setRole(parsed.role || 'student');
      } else {
        setProfile(DEFAULT_STUDENT_PROFILE);
      }
    } catch {
      setProfile(DEFAULT_STUDENT_PROFILE);
    }
  };

  const saveLocalProfile = (p: Profile) => {
    try {
      localStorage.setItem('pohpoh_profile', JSON.stringify(p));
    } catch {
      // Ignorer les erreurs localStorage
    }
  };

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (!error && data) {
        setProfile(data as Profile);
        setRole(data.role as 'student' | 'parent');
        saveLocalProfile(data as Profile);
      }
    } catch (err) {
      console.warn('Erreur lors du chargement du profil Supabase:', err);
    }
  };

  // Connexion rapide Élève (par pseudo, avatar et classe)
  const signInStudent = async (username: string, avatar: string, grade: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const newProfile: Profile = {
        id: user?.id || `student-${Date.now()}`,
        username: username.trim() || 'Petit Champion',
        avatar_url: avatar || '🦊',
        role: 'student',
        grade_level: grade || 'CM1',
        stars: profile?.stars ?? 100,
        streak_days: profile?.streak_days ?? 1,
        hearts: 5,
        parent_pin: profile?.parent_pin ?? '1234',
        created_at: profile?.created_at ?? new Date().toISOString(),
      };

      setProfile(newProfile);
      setRole('student');
      saveLocalProfile(newProfile);

      if (isSupabaseConfigured && user) {
        await supabase.from('profiles').upsert(newProfile);
      }

      return { success: true };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue';
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Connexion Parent (Email & Mot de passe)
  const signInParent = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        if (data.user) {
          setUser(data.user);
          await fetchProfile(data.user.id);
        }
      } else {
        // Simulation locale
        const parentProfile: Profile = {
          id: `parent-${Date.now()}`,
          username: email.split('@')[0],
          email,
          avatar_url: '🦉',
          role: 'parent',
          grade_level: profile?.grade_level || 'CM1',
          stars: profile?.stars ?? 140,
          streak_days: profile?.streak_days ?? 4,
          hearts: 5,
          parent_pin: '1234',
          created_at: new Date().toISOString(),
        };
        setProfile(parentProfile);
        setRole('parent');
        saveLocalProfile(parentProfile);
      }

      return { success: true };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Identifiants incorrects';
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Inscription Parent (Création de compte)
  const signUpParent = async (email: string, password: string, username: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              username,
              role: 'parent',
            },
          },
        });

        if (error) throw error;
        if (data.user) {
          const newProfile: Profile = {
            id: data.user.id,
            username: username.trim() || 'Parent POHPOH',
            email,
            avatar_url: '🦉',
            role: 'parent',
            grade_level: 'CM1',
            stars: 0,
            streak_days: 1,
            hearts: 5,
            parent_pin: '1234',
            created_at: new Date().toISOString(),
          };
          await supabase.from('profiles').upsert(newProfile);
          setProfile(newProfile);
          setRole('parent');
        }
      } else {
        const parentProfile: Profile = {
          id: `parent-${Date.now()}`,
          username: username.trim() || 'Parent POHPOH',
          email,
          avatar_url: '🦉',
          role: 'parent',
          grade_level: 'CM1',
          stars: 50,
          streak_days: 1,
          hearts: 5,
          parent_pin: '1234',
          created_at: new Date().toISOString(),
        };
        setProfile(parentProfile);
        setRole('parent');
        saveLocalProfile(parentProfile);
      }

      return { success: true };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la création du compte';
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Déconnexion
  const signOut = async () => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        await supabase.auth.signOut();
      }
      setUser(null);
      setProfile(DEFAULT_STUDENT_PROFILE);
      setRole('student');
      saveLocalProfile(DEFAULT_STUDENT_PROFILE);
    } finally {
      setIsLoading(false);
    }
  };

  // Mettre à jour le profil (étoiles, niveau, avatar, etc.)
  const updateProfile = async (updates: Partial<Profile>) => {
    if (!profile) return;
    const updated = { ...profile, ...updates };
    setProfile(updated);
    saveLocalProfile(updated);

    if (isSupabaseConfigured && profile.id && !profile.id.startsWith('guest-')) {
      try {
        await supabase.from('profiles').update(updates).eq('id', profile.id);
      } catch (err) {
        console.warn('Erreur mise à jour profil Supabase:', err);
      }
    }
  };

  const switchRole = (newRole: 'student' | 'parent') => {
    setRole(newRole);
    if (profile) {
      const updated = { ...profile, role: newRole };
      setProfile(updated);
      saveLocalProfile(updated);
    }
  };

  const verifyParentPin = (pin: string): boolean => {
    const expected = profile?.parent_pin || '1234';
    return pin.trim() === expected.trim();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        role,
        isLoading,
        signInStudent,
        signInParent,
        signUpParent,
        signOut,
        updateProfile,
        switchRole,
        verifyParentPin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
