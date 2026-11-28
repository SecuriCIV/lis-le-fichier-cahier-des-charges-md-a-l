'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Play, 
  CheckCircle2, 
  Lock, 
  Trophy, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { Subject, Chapter } from '@/types/database';
import { playBubblePop } from '@/lib/soundEffects';

interface SubjectModalProps {
  subject: Subject | null;
  soundEnabled: boolean;
  onClose: () => void;
  onStartChapter: (chapter: Chapter, subject: Subject) => void;
}

export const SubjectModal: React.FC<SubjectModalProps> = ({
  subject,
  soundEnabled,
  onClose,
  onStartChapter,
}) => {
  if (!subject) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Arrière-plan flouté */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            if (soundEnabled) playBubblePop(0.9);
            onClose();
          }}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />

        {/* Contenu de la modale */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10"
        >
          {/* Header coloré de la matière */}
          <div className={`p-6 bg-gradient-to-r ${subject.bgGradient} text-white relative bubble-gloss`}>
            <button
              onClick={() => {
                if (soundEnabled) playBubblePop(0.9);
                onClose();
              }}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center text-white transition-transform active:scale-90"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <span className="text-xs uppercase font-extrabold tracking-wider bg-white/30 px-2.5 py-0.5 rounded-full">
                  Matière
                </span>
                <h3 className="text-2xl font-black mt-1 leading-tight">
                  {subject.title}
                </h3>
              </div>
            </div>

            <p className="mt-3 text-sm text-white/90 font-medium">
              {subject.tagline}
            </p>

            {/* Progression globale */}
            <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs font-bold">
              <span>Progression globale</span>
              <span>{subject.completedChapters} sur {subject.totalChapters} terminés</span>
            </div>
            <div className="w-full bg-black/20 h-2.5 rounded-full mt-1.5 overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(subject.completedChapters / subject.totalChapters) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Liste des chapitres / niveaux */}
          <div className="p-6 max-h-[60vh] overflow-y-auto space-y-3">
            <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">
              Chapitres & Quêtes
            </h4>

            {subject.chapters?.map((chapter, idx) => (
              <div
                key={chapter.id}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  chapter.unlocked
                    ? 'bg-slate-50 border-slate-200 hover:border-pink-300 hover:bg-pink-50/30'
                    : 'bg-slate-100/60 border-slate-200/60 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                      chapter.score === 100
                        ? 'bg-emerald-100 text-emerald-600'
                        : chapter.unlocked
                        ? 'bg-pink-100 text-pink-600'
                        : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    {chapter.score === 100 ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : chapter.unlocked ? (
                      idx + 1
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <h5 className="font-extrabold text-sm text-slate-800">
                      {chapter.title}
                    </h5>
                    <p className="text-xs text-slate-500">
                      {chapter.description}
                    </p>
                    {chapter.score !== undefined && chapter.score > 0 && (
                      <span className="inline-block mt-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        Score : {chapter.score}% ⭐
                      </span>
                    )}
                  </div>
                </div>

                {/* Bouton d'action */}
                {chapter.unlocked ? (
                  <button
                    onClick={() => {
                      if (soundEnabled) playBubblePop(1.2);
                      onStartChapter(chapter, subject);
                    }}
                    className="btn-round-3d bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white text-xs px-4 py-2.5 flex items-center gap-1.5 shrink-0 shadow-md"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Jouer</span>
                  </button>
                ) : (
                  <div className="text-xs text-slate-400 font-bold px-3 py-1 rounded-full bg-slate-200/80">
                    Bientôt
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
