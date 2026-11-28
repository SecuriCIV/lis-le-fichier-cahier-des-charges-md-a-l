'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  X, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  RotateCcw, 
  Star,
  Sparkles 
} from 'lucide-react';
import { Chapter, Subject, QuizQuestion } from '@/types/database';
import { SAMPLE_QUIZZES } from '@/lib/subjectsData';
import { playBubblePop, playSuccessChime } from '@/lib/soundEffects';

interface QuickQuizModalProps {
  chapter: Chapter | null;
  subject: Subject | null;
  soundEnabled: boolean;
  onClose: () => void;
  onComplete: (score: number, starsEarned: number) => void;
}

export const QuickQuizModal: React.FC<QuickQuizModalProps> = ({
  chapter,
  subject,
  soundEnabled,
  onClose,
  onComplete,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  if (!chapter || !subject) return null;

  // Retrieve questions or create generic ones if none found
  const questions: QuizQuestion[] = SAMPLE_QUIZZES[chapter.id] || [
    {
      id: 'default-1',
      chapter_id: chapter.id,
      question: `Question d'entraînement pour « ${chapter.title} » : Prêt(e) à relever le défi ?`,
      options: ['Oui, super motivé(e) !', 'Toujours prêt(e)', 'C\'est parti !', 'À 100% !'],
      correct_answer: 0,
      explanation: 'Bravo ! C\'est cette bonne attitude qui fait les champions !'
    }
  ];

  const currentQuestion = questions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    if (soundEnabled) playBubblePop(1.1);
    setSelectedOption(idx);
  };

  const handleVerify = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);

    const isCorrect = selectedOption === currentQuestion.correct_answer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      if (soundEnabled) playSuccessChime();

      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.65 },
          colors: ['#FF477E', '#06D6A0', '#FFD166', '#118AB2'],
        });
      } catch {
        // Safe fallback
      }
    } else {
      if (soundEnabled) playBubblePop(0.7);
    }
  };

  const handleNext = () => {
    if (soundEnabled) playBubblePop(1.0);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
      setShowHint(false);
    } else {
      setIsFinished(true);
      const finalScorePercent = Math.round(((score + (selectedOption === currentQuestion.correct_answer ? 0 : 0)) / questions.length) * 100);
      const starsEarned = Math.max(1, score * 5);
      onComplete(finalScorePercent, starsEarned);
    }
  };

  const restartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setShowHint(false);
    setIsFinished(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/50 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10"
        >
          {/* Header */}
          <div className={`p-5 bg-gradient-to-r ${subject.bgGradient} text-white flex items-center justify-between`}>
            <div>
              <span className="text-xs uppercase font-extrabold tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                {subject.title}
              </span>
              <h3 className="text-lg font-black mt-1 line-clamp-1">
                {chapter.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-transform active:scale-90"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          {!isFinished ? (
            <div className="p-6">
              {/* Progress bar */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
                <span>Question {currentIdx + 1} sur {questions.length}</span>
                <span>{Math.round(((currentIdx + 1) / questions.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full mb-6 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-pink-500 to-rose-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <h4 className="text-lg font-black text-slate-800 leading-snug mb-5">
                {currentQuestion.question}
              </h4>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correct_answer;

                  let optionStyle = 'bg-white border-slate-200 text-slate-700 hover:border-pink-300 hover:bg-pink-50/20';
                  if (isSelected && !isSubmitted) {
                    optionStyle = 'bg-pink-50 border-pink-500 text-pink-700 ring-2 ring-pink-400';
                  } else if (isSubmitted) {
                    if (isCorrect) {
                      optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-400';
                    } else if (isSelected && !isCorrect) {
                      optionStyle = 'bg-red-50 border-red-500 text-red-800 ring-2 ring-red-400';
                    } else {
                      optionStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-50';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isSubmitted}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm transition-all flex items-center justify-between shadow-sm active:scale-[0.98] ${optionStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-600">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </div>

                      {isSubmitted && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {isSubmitted && isSelected && !isCorrect && (
                        <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Hint button */}
              {currentQuestion.hint && !isSubmitted && (
                <div className="mb-4">
                  {!showHint ? (
                    <button
                      onClick={() => {
                        if (soundEnabled) playBubblePop(1.3);
                        setShowHint(true);
                      }}
                      className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1.5"
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span>Besoin d'un petit indice ?</span>
                    </button>
                  ) : (
                    <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs font-medium text-amber-900">
                      💡 <span className="font-bold">Indice :</span> {currentQuestion.hint}
                    </div>
                  )}
                </div>
              )}

              {/* Explication après réponse */}
              {isSubmitted && currentQuestion.explanation && (
                <div className={`p-4 rounded-2xl mb-4 text-xs font-medium border ${
                  selectedOption === currentQuestion.correct_answer
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}>
                  <p className="font-bold mb-1">
                    {selectedOption === currentQuestion.correct_answer ? '🎉 Bravo !' : '💡 Pas de panique !'}
                  </p>
                  <p>{currentQuestion.explanation}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                {!isSubmitted ? (
                  <button
                    disabled={selectedOption === null}
                    onClick={handleVerify}
                    className={`btn-round-3d px-6 py-3 text-sm text-white ${
                      selectedOption !== null
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 shadow-pink-500/30'
                        : 'bg-slate-300 cursor-not-allowed shadow-none'
                    }`}
                  >
                    Valider ma réponse
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="btn-round-3d bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 text-sm flex items-center gap-2 shadow-emerald-500/30"
                  >
                    <span>Continuer</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Summary Screen */
            <div className="p-8 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-300 via-amber-400 to-orange-400 flex items-center justify-center text-white shadow-xl shadow-amber-400/40 mb-4 animate-bounce">
                <Star className="w-10 h-10 fill-white text-white" />
              </div>

              <h4 className="text-2xl font-black text-slate-800">
                Défi terminé ! 🌟
              </h4>
              <p className="text-sm text-slate-500 mt-1 max-w-xs">
                Tu as répondu avec brio aux questions de ce chapitre.
              </p>

              {/* Score Card */}
              <div className="my-6 p-4 rounded-2xl bg-amber-50 border border-amber-200/80 w-full max-w-xs">
                <div className="text-3xl font-black text-amber-600">
                  {score} / {questions.length}
                </div>
                <div className="text-xs font-bold text-amber-800 mt-1">
                  bonnes réponses
                </div>
                <div className="mt-3 pt-3 border-t border-amber-200 flex items-center justify-center gap-2 text-xs font-black text-amber-700">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>+{Math.max(1, score * 5)} Étoiles récoltées !</span>
                </div>
              </div>

              <div className="flex gap-3 w-full max-w-xs">
                <button
                  onClick={restartQuiz}
                  className="flex-1 py-3 px-4 rounded-full border-2 border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-50 active:scale-95 transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Rejouer</span>
                </button>
                <button
                  onClick={onClose}
                  className="btn-round-3d flex-1 py-3 px-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold shadow-md"
                >
                  Super, merci !
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
