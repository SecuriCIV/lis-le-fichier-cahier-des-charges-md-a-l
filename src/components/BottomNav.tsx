'use client';

import React from 'react';
import { Home, Zap, Trophy, User } from 'lucide-react';
import { playBubblePop } from '@/lib/soundEffects';

export type NavTab = 'home' | 'challenges' | 'trophies' | 'profile';

interface BottomNavProps {
  currentTab: NavTab;
  soundEnabled: boolean;
  onSelectTab: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  soundEnabled,
  onSelectTab,
}) => {
  const tabs = [
    { id: 'home' as NavTab, label: 'Accueil', icon: Home },
    { id: 'challenges' as NavTab, label: 'Défis Express', icon: Zap },
    { id: 'trophies' as NavTab, label: 'Trophées', icon: Trophy },
    { id: 'profile' as NavTab, label: 'Profil', icon: User },
  ];

  return (
    <div className="fixed bottom-4 inset-x-0 z-30 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto bg-white/90 backdrop-blur-lg border border-slate-200/80 shadow-2xl rounded-full p-1.5 flex items-center gap-1 sm:gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => {
                if (soundEnabled) playBubblePop(isActive ? 1.0 : 1.3);
                onSelectTab(tab.id);
              }}
              className={`relative px-3 sm:px-5 py-2 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/25 active:scale-95'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/70 active:scale-95'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
