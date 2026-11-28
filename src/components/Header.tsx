'use client';

import React, { useState } from 'react';
import { Sparkles, Flame, Star, Heart, Volume2, VolumeX, ShieldCheck, User, LogIn } from 'lucide-react';
import { playBubblePop } from '@/lib/soundEffects';
import { useAuth } from '@/context/AuthContext';

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenAuth: () => void;
  onOpenParentZone: () => void;
}

const GRADES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème'];

export const Header: React.FC<HeaderProps> = ({
  soundEnabled,
  onToggleSound,
  onOpenAuth,
  onOpenParentZone,
}) => {
  const { profile, role, updateProfile } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const gradeLevel = profile?.grade_level || 'CM1';
  const stars = profile?.stars ?? 140;
  const streak = profile?.streak_days ?? 4;
  const hearts = profile?.hearts ?? 5;

  const handleGradeChange = (newGrade: string) => {
    if (soundEnabled) playBubblePop(1.1);
    updateProfile({ grade_level: newGrade });
  };

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-white/80 border-b border-rose-100/70 px-4 py-3 sm:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
        {/* Logo POHPOH */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => {
              if (soundEnabled) playBubblePop(1.4);
            }}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 flex items-center justify-center text-white shadow-lg shadow-pink-500/30 cursor-pointer transform hover:scale-105 active:scale-95 transition-all bubble-gloss"
          >
            <Sparkles className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                POHPOH
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full font-bold bg-pink-100 text-pink-600 border border-pink-200">
                MVP
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
              L'école qui pétille ! ✨
            </p>
          </div>
        </div>

        {/* Compteurs & Accès Utilisateur / Parent */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sélecteur de niveau */}
          <div className="relative hidden sm:block">
            <select
              value={gradeLevel}
              onChange={(e) => handleGradeChange(e.target.value)}
              className="appearance-none bg-amber-50 text-amber-800 font-bold text-xs px-3 py-1.5 pr-7 rounded-full border border-amber-200 shadow-sm cursor-pointer hover:bg-amber-100 transition-colors focus:outline-none"
            >
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  Niveau {g}
                </option>
              ))}
            </select>
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-xs text-amber-700">
              ▼
            </span>
          </div>

          {/* Vies */}
          <div className="flex items-center gap-1 bg-red-50 text-red-600 px-2.5 py-1.5 rounded-full font-black text-xs sm:text-sm border border-red-200 shadow-sm">
            <Heart className="w-4 h-4 fill-red-500 text-red-500 animate-pulse" />
            <span>{hearts}</span>
          </div>

          {/* Flamme / Série */}
          <div className="flex items-center gap-1 bg-orange-50 text-orange-600 px-2.5 py-1.5 rounded-full font-black text-xs sm:text-sm border border-orange-200 shadow-sm">
            <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
            <span>{streak} j</span>
          </div>

          {/* Étoiles */}
          <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2.5 py-1.5 rounded-full font-black text-xs sm:text-sm border border-yellow-200 shadow-sm">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-500" />
            <span>{stars}</span>
          </div>

          {/* Bouton Espace Parents */}
          <button
            onClick={() => {
              if (soundEnabled) playBubblePop(1.1);
              onOpenParentZone();
            }}
            title="Accéder à l'Espace Parents"
            className={`hidden md:flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${
              role === 'parent'
                ? 'bg-purple-100 text-purple-700 border-purple-300'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
            <span>{role === 'parent' ? 'Espace Parent' : 'Parents'}</span>
          </button>

          {/* Profil Utilisateur / Connexion */}
          <button
            onClick={() => {
              if (soundEnabled) playBubblePop(1.2);
              onOpenAuth();
            }}
            className="flex items-center gap-1.5 p-1 sm:px-3 sm:py-1.5 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200 text-pink-700 font-bold text-xs transition-transform active:scale-95 shadow-sm"
          >
            <span className="text-base sm:text-lg leading-none">
              {profile?.avatar_url || '🦊'}
            </span>
            <span className="hidden lg:inline max-w-[80px] truncate">
              {profile?.username || 'Connexion'}
            </span>
          </button>

          {/* Bouton Son */}
          <button
            onClick={() => {
              if (!soundEnabled) playBubblePop(1.2);
              onToggleSound();
            }}
            title={soundEnabled ? 'Désactiver le son' : 'Activer le son'}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors shadow-sm active:scale-90"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
