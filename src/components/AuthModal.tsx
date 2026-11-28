'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, User, ShieldCheck, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { playBubblePop, playSuccessChime } from '@/lib/soundEffects';

interface AuthModalProps {
  isOpen: boolean;
  soundEnabled: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const AVATARS = ['🦊', '🐼', '🦁', '🦉', '🐬', '🦄', '🐱', '🚀'];
const GRADES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème'];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  soundEnabled,
  onClose,
  onSuccess,
}) => {
  const { profile, signInStudent, signInParent, signUpParent } = useAuth();
  const [tab, setTab] = useState<'student' | 'parent'>('student');

  // État formulaire Élève
  const [studentName, setStudentName] = useState(profile?.username || 'Petit Renard');
  const [selectedAvatar, setSelectedAvatar] = useState(profile?.avatar_url || '🦊');
  const [selectedGrade, setSelectedGrade] = useState(profile?.grade_level || 'CM1');

  // État formulaire Parent
  const [isParentSignUp, setIsParentSignUp] = useState(false);
  const [parentEmail, setParentEmail] = useState('');
  const [parentPassword, setParentPassword] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentGateAnswer, setParentGateAnswer] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (soundEnabled) playSuccessChime();
    setIsLoading(true);
    await signInStudent(studentName, selectedAvatar, selectedGrade);
    setIsLoading(false);
    onClose();
    onSuccess?.();
  };

  const handleParentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Défi de calcul parental pour s'assurer que c'est un adulte
    if (parentGateAnswer.trim() !== '56') {
      if (soundEnabled) playBubblePop(0.7);
      setErrorMessage('Réponse au calcul parental incorrecte (indice : 7 × 8 = 56).');
      return;
    }

    if (!parentEmail || !parentPassword) {
      setErrorMessage('Veuillez remplir tous les champs requis.');
      return;
    }

    setIsLoading(true);
    if (isParentSignUp) {
      const res = await signUpParent(parentEmail, parentPassword, parentName || 'Parent POHPOH');
      setIsLoading(false);
      if (res.success) {
        if (soundEnabled) playSuccessChime();
        onClose();
        onSuccess?.();
      } else {
        setErrorMessage(res.error || 'Erreur lors de l\'inscription');
      }
    } else {
      const res = await signInParent(parentEmail, parentPassword);
      setIsLoading(false);
      if (res.success) {
        if (soundEnabled) playSuccessChime();
        onClose();
        onSuccess?.();
      } else {
        setErrorMessage(res.error || 'Email ou mot de passe incorrect');
      }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            if (soundEnabled) playBubblePop(0.9);
            onClose();
          }}
          className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10"
        >
          {/* Header avec onglets Élève / Parent */}
          <div className="p-6 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white relative bubble-gloss">
            <button
              onClick={() => {
                if (soundEnabled) playBubblePop(0.9);
                onClose();
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-transform active:scale-90"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                Espace POHPOH
              </span>
            </div>
            <h3 className="text-2xl font-black">Qui se connecte ?</h3>

            {/* Onglets de rôle */}
            <div className="grid grid-cols-2 gap-2 mt-4 p-1 rounded-2xl bg-black/20 backdrop-blur-md">
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) playBubblePop(1.1);
                  setTab('student');
                  setErrorMessage('');
                }}
                className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                  tab === 'student'
                    ? 'bg-white text-rose-600 shadow-md'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <span>🎒 Élève</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) playBubblePop(1.2);
                  setTab('parent');
                  setErrorMessage('');
                }}
                className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                  tab === 'parent'
                    ? 'bg-white text-purple-700 shadow-md'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <span>👨‍👩‍👧 Espace Parents</span>
              </button>
            </div>
          </div>

          {/* Formulaire Élève */}
          {tab === 'student' && (
            <form onSubmit={handleStudentSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                  Choisis ton super-avatar :
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {AVATARS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) playBubblePop(1.3);
                        setSelectedAvatar(av);
                      }}
                      className={`h-12 rounded-2xl text-2xl flex items-center justify-center border-2 transition-all ${
                        selectedAvatar === av
                          ? 'border-pink-500 bg-pink-50 scale-105 shadow-md'
                          : 'border-slate-100 hover:border-pink-200 bg-slate-50'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Ton prénom ou pseudo magique :
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Ex: Léa, Lucas, Maya..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-2xl border border-slate-200 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Ta classe actuelle :
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {GRADES.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) playBubblePop(1.1);
                        setSelectedGrade(g);
                      }}
                      className={`py-2 rounded-xl text-xs font-bold transition-all ${
                        selectedGrade === g
                          ? 'bg-rose-500 text-white shadow-md'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-round-3d w-full py-3.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold text-sm shadow-pink-500/25 flex items-center justify-center gap-2 mt-2"
              >
                <span>C'est parti, j'apprends !</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Formulaire Espace Parents */}
          {tab === 'parent' && (
            <form onSubmit={handleParentSubmit} className="p-6 space-y-4">
              <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200 text-purple-900 text-xs">
                <div className="flex items-center gap-1.5 font-bold mb-0.5">
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  <span>Zone sécurisée pour les parents</span>
                </div>
                <p>Accédez aux bilans détaillés, temps passé et personnalisation du niveau.</p>
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  ⚠️ {errorMessage}
                </div>
              )}

              {isParentSignUp && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                    Votre nom / prénom :
                  </label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Ex: Sophie Martin"
                    className="w-full px-3 py-2.5 rounded-2xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Email :
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    placeholder="parent@exemple.fr"
                    className="w-full pl-9 pr-3 py-2.5 rounded-2xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Mot de passe :
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={parentPassword}
                    onChange={(e) => setParentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2.5 rounded-2xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>
              </div>

              {/* Contrôle parental (Question anti-enfant) */}
              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
                <label className="block text-xs font-bold text-amber-900 mb-1">
                  Vérification parentale : Combien font 7 × 8 ?
                </label>
                <input
                  type="text"
                  required
                  value={parentGateAnswer}
                  onChange={(e) => setParentGateAnswer(e.target.value)}
                  placeholder="Écrivez le résultat en chiffres"
                  className="w-full px-3 py-2 rounded-xl border border-amber-300 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-round-3d w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-sm shadow-purple-600/25 flex items-center justify-center gap-2"
              >
                <span>{isLoading ? 'Connexion en cours...' : isParentSignUp ? 'Créer mon compte parent' : 'Accéder à l\'Espace Parents'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsParentSignUp(!isParentSignUp);
                    setErrorMessage('');
                  }}
                  className="text-xs font-bold text-purple-600 hover:text-purple-700 underline"
                >
                  {isParentSignUp
                    ? 'Déjà un compte ? Se connecter'
                    : 'Pas encore de compte ? S\'inscrire'}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
