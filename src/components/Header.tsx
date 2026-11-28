'use client';

import React from 'react';
import { Sparkles, Flame, Star, Heart, Volume2, VolumeX } from 'lucide-react';
import { playBubblePop } from '@/lib/soundEffects';

interface HeaderProps {
  stars: number;
  streak: number;
  hearts: number;
  soundEnabled: boolean;
  gradeLevel: string;
  onToggleSound: () => void;
  onChangeGrade: (grade: string) => void;
}

const GRADES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème'];

export const Header: React.FC<HeaderProps> = ({
  stars,
  streak,
  hearts,
  soundEnabled,
  gradeLevel,
  onToggleSound,
  onChangeGrade,
}) => {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-white/75 border-b border-rose-100/60 px-4 py-3 sm:px-8">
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

        {/* Sélecteur de niveau & Compteurs */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Niveau scolaire */}
          <div className="relative">
            <select
              value={gradeLevel}
              onChange={(e) => {
                if (soundEnabled) playBubblePop(1.1);
                onChangeGrade(e.target.value);
              }}
              className="appearance-none bg-amber-50 text-amber-800 font-bold text-xs sm:text-sm px-3 py-1.5 pr-7 rounded-full border border-amber-200 shadow-sm cursor-pointer hover:bg-amber-100 transition-colors focus:outline-none"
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

          {/* Vies / Énergie */}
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

          {/* Bouton Muet / Son */}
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
