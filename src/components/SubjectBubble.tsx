'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  BookOpen, 
  Sparkles, 
  Globe, 
  Smile, 
  Puzzle, 
  Palette, 
  Brain,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { Subject } from '@/types/database';
import { playBubblePop } from '@/lib/soundEffects';

interface SubjectBubbleProps {
  subject: Subject;
  index: number;
  soundEnabled: boolean;
  onSelect: (subject: Subject) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Calculator,
  BookOpen,
  Sparkles,
  Globe,
  Smile,
  Puzzle,
  Palette,
  Brain,
};

export const SubjectBubble: React.FC<SubjectBubbleProps> = ({
  subject,
  index,
  soundEnabled,
  onSelect,
}) => {
  const IconComponent = ICON_MAP[subject.icon] || Sparkles;

  const handleClick = () => {
    if (soundEnabled) {
      // Dynamic pitch depending on index for a cute musical bubble scale!
      const pitches = [1.0, 1.15, 1.3, 1.45, 1.6, 1.75];
      playBubblePop(pitches[index % pitches.length]);
    }
    onSelect(subject);
  };

  // Staggered floating delays
  const floatDelays = ['0s', '1.2s', '2.4s', '0.6s', '1.8s', '3.0s'];
  const floatAnimation =
    index % 2 === 0 ? 'animate-bubble-float' : 'animate-bubble-reverse';

  const progressPercent = Math.round(
    (subject.completedChapters / subject.totalChapters) * 100
  );

  return (
    <div
      className={`relative flex flex-col items-center ${floatAnimation}`}
      style={{ animationDelay: floatDelays[index % floatDelays.length] }}
    >
      {/* Badge optionnel au sommet de la bulle */}
      {subject.badge && (
        <span className="absolute -top-3 z-20 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-white/95 text-slate-800 shadow-md border border-slate-200/80 animate-bounce">
          {subject.badge}
        </span>
      )}

      {/* Bulle interactive principale */}
      <motion.button
        whileHover={{ scale: 1.06, rotate: [-1, 1, 0] }}
        whileTap={{ scale: 0.94 }}
        onClick={handleClick}
        className={`group relative rounded-full p-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-pink-300/50 shadow-xl hover:shadow-2xl ${
          subject.bubbleSize === 'lg'
            ? 'w-44 h-44 sm:w-52 sm:h-52'
            : subject.bubbleSize === 'md'
            ? 'w-36 h-36 sm:w-44 sm:h-44'
            : 'w-32 h-32 sm:w-36 sm:h-36'
        }`}
      >
        {/* Halo lumineux et texture de fond */}
        <div
          className={`w-full h-full rounded-full bg-gradient-to-br ${subject.bgGradient} p-1 text-white flex flex-col items-center justify-center text-center shadow-inner bubble-gloss`}
        >
          {/* Cercles concentriques décoratifs */}
          <div className="absolute inset-2 rounded-full border border-white/20 pointer-events-none" />

          {/* Icône de matière */}
          <div className="p-3 sm:p-4 rounded-full bg-white/20 backdrop-blur-sm shadow-md mb-1.5 group-hover:rotate-6 transition-transform">
            <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 text-white drop-shadow-md" />
          </div>

          {/* Titre */}
          <span className="font-extrabold text-sm sm:text-base px-2 leading-tight drop-shadow-sm text-white">
            {subject.title}
          </span>

          {/* Mini barre ou badge de progression */}
          <div className="mt-1 flex items-center gap-1 text-[11px] font-bold bg-black/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-white/90">
            {progressPercent === 100 ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                <span>Terminé !</span>
              </>
            ) : (
              <span>{subject.completedChapters}/{subject.totalChapters} chapitres</span>
            )}
          </div>
        </div>
      </motion.button>

      {/* Petit sous-titre sous la bulle */}
      <div className="mt-3 text-center max-w-[200px]">
        <p className="text-xs font-semibold text-slate-600 line-clamp-1">
          {subject.tagline}
        </p>
      </div>
    </div>
  );
};
