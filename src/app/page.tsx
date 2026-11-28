'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  Target, 
  Trophy, 
  Flame, 
  Award, 
  CheckCircle2, 
  Database,
  ShieldCheck,
  UserCheck,
  LogOut,
  Edit3
} from 'lucide-react';
import { Header } from '@/components/Header';
import { SubjectBubble } from '@/components/SubjectBubble';
import { SubjectModal } from '@/components/SubjectModal';
import { QuickQuizModal } from '@/components/QuickQuizModal';
import { AuthModal } from '@/components/AuthModal';
import { ParentZoneModal } from '@/components/ParentZoneModal';
import { BottomNav, NavTab } from '@/components/BottomNav';
import { INITIAL_SUBJECTS } from '@/lib/subjectsData';
import { Subject, Chapter } from '@/types/database';
import { isSupabaseConfigured } from '@/lib/supabase';
import { playBubblePop } from '@/lib/soundEffects';
import { useAuth } from '@/context/AuthContext';

export default function HomePage() {
  const { profile, role, updateProfile, signOut } = useAuth();

  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [activeChapter, setActiveChapter] = useState<{ chapter: Chapter; subject: Subject } | null>(null);
  const [currentTab, setCurrentTab] = useState<NavTab>('home');

  // Modales d'authentification et zone parentale
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isParentZoneOpen, setIsParentZoneOpen] = useState(false);

  // Audio
  const [soundEnabled, setSoundEnabled] = useState(true);

  const gradeLevel = profile?.grade_level || 'CM1';

  // Lancement d'un chapitre
  const handleStartChapter = (chapter: Chapter, subject: Subject) => {
    setSelectedSubject(null);
    setActiveChapter({ chapter, subject });
  };

  // Fin du quiz
  const handleQuizComplete = (finalScore: number, starsEarned: number) => {
    // Mise à jour du profil utilisateur connecté
    if (profile) {
      updateProfile({
        stars: (profile.stars || 0) + starsEarned,
      });
    }

    if (activeChapter) {
      setSubjects((prev) =>
        prev.map((s) => {
          if (s.id !== activeChapter.subject.id) return s;
          const updatedChapters = s.chapters?.map((c) =>
            c.id === activeChapter.chapter.id
              ? { ...c, score: Math.max(c.score || 0, finalScore) }
              : c
          );
          return {
            ...s,
            completedChapters: Math.min(s.totalChapters, s.completedChapters + (finalScore >= 60 ? 1 : 0)),
            chapters: updatedChapters,
          };
        })
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-28">
      {/* Barre supérieure connectée à l'Auth */}
      <Header
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenParentZone={() => setIsParentZoneOpen(true)}
      />

      {/* Contenu principal */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-8 py-6">
        {currentTab === 'home' && (
          <>
            {/* Bannière de bienvenue dynamique */}
            <section className="mb-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 text-white shadow-xl shadow-pink-500/15 relative overflow-hidden bubble-gloss">
              <div className="max-w-xl relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    Bonjour {profile?.username || 'Champion(ne)'} • Classe de {gradeLevel}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-black leading-tight">
                  Prêt(e) à faire pétiller tes neurones ?
                </h1>
                <p className="mt-2 text-white/90 text-sm sm:text-base font-medium">
                  Touche une bulle pour explorer un monde de découvertes, relever des défis express et collectionner des étoiles !
                </p>

                {/* Objectif quotidien */}
                <div className="mt-5 p-3.5 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-between gap-3 max-w-md border border-white/20">
                  <div className="flex items-center gap-2.5">
                    <Target className="w-5 h-5 text-amber-200" />
                    <span className="text-xs sm:text-sm font-bold">
                      Objectif du jour : 2 / 3 défis réussis
                    </span>
                  </div>
                  <span className="text-xs font-black bg-white/30 px-2.5 py-0.5 rounded-full">
                    66%
                  </span>
                </div>
              </div>

              {/* Décoration en arrière-plan */}
              <div className="absolute -right-8 -bottom-8 w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            </section>

            {/* Note d'information Supabase */}
            {!isSupabaseConfigured && (
              <div className="mb-8 p-4 rounded-2xl bg-blue-50/80 border border-blue-200/80 text-blue-900 flex items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5">
                  <Database className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>
                    <strong>Mode Supabase :</strong> Module Auth prêt. Les sessions locales et distantes sont synchronisables (voir <code>.env.example</code>).
                  </span>
                </div>
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="text-[11px] font-bold uppercase tracking-wider bg-blue-200/80 text-blue-900 px-3 py-1.5 rounded-full hover:bg-blue-300 transition-colors"
                >
                  Gérer profil
                </button>
              </div>
            )}

            {/* Titre de la section des Bulles */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                  <span>Matières à explorer</span>
                  <span className="text-xs font-black bg-pink-100 text-pink-600 px-2.5 py-0.5 rounded-full">
                    {subjects.length} bulles
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  Clique sur une bulle pour ouvrir ses chapitres
                </p>
              </div>
            </div>

            {/* Nuage de Bulles de Matières */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-6 sm:gap-x-10 justify-items-center py-4">
              {subjects.map((subject, index) => (
                <SubjectBubble
                  key={subject.id}
                  subject={subject}
                  index={index}
                  soundEnabled={soundEnabled}
                  onSelect={(sub) => setSelectedSubject(sub)}
                />
              ))}
            </div>
          </>
        )}

        {/* Onglet Défis Express */}
        {currentTab === 'challenges' && (
          <section className="space-y-4 max-w-xl mx-auto py-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black text-slate-800">
                Défis Express du Jour ⚡
              </h2>
              <p className="text-sm text-slate-500 font-medium mt-1">
                Termine ces défis rapides pour conserver ta série de flammes !
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-rose-50 border border-rose-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold">
                    📐
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800">
                      Calcul chrono : 5 tables à la suite
                    </h4>
                    <p className="text-xs text-slate-500">+20 étoiles ⭐</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const mathSub = subjects.find((s) => s.slug === 'maths');
                    if (mathSub && mathSub.chapters?.[0]) {
                      handleStartChapter(mathSub.chapters[0], mathSub);
                    }
                  }}
                  className="btn-round-3d bg-rose-500 hover:bg-rose-600 text-white text-xs px-4 py-2"
                >
                  Démarrer
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-blue-50 border border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                    📖
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800">
                      Quiz vocabulaire : Les synonymes
                    </h4>
                    <p className="text-xs text-slate-500">+15 étoiles ⭐</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const frSub = subjects.find((s) => s.slug === 'francais');
                    if (frSub && frSub.chapters?.[0]) {
                      handleStartChapter(frSub.chapters[0], frSub);
                    }
                  }}
                  className="btn-round-3d bg-blue-500 hover:bg-blue-600 text-white text-xs px-4 py-2"
                >
                  Démarrer
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Onglet Trophées */}
        {currentTab === 'trophies' && (
          <section className="space-y-6 max-w-2xl mx-auto py-4">
            <div className="text-center">
              <h2 className="text-2xl font-black text-slate-800">
                Tes Trophées & Badges 🏆
              </h2>
              <p className="text-sm text-slate-500 font-medium mt-1">
                Débloque-les tous en explorant chaque matière de POHPOH !
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { title: 'Première Bulle', desc: 'Avoir terminé 1 chapitre', icon: '🎈', unlocked: true },
                { title: 'Calculateur Fou', desc: 'Score parfait en maths', icon: '🧠', unlocked: true },
                { title: 'Flambée 3 jours', desc: 'Apprendre 3 jours d\'affilée', icon: '🔥', unlocked: true },
                { title: 'Cosmonaute', desc: 'Finir le chapitre Espace', icon: '🚀', unlocked: false },
                { title: 'Polyglotte', desc: 'Réussir le quiz d\'anglais', icon: '🇬🇧', unlocked: false },
                { title: 'Grand Maître', desc: '1000 étoiles collectées', icon: '👑', unlocked: false },
              ].map((badge, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-3xl border text-center flex flex-col items-center justify-center transition-all ${
                    badge.unlocked
                      ? 'bg-white border-amber-200 shadow-md shadow-amber-400/10'
                      : 'bg-slate-100/70 border-slate-200 opacity-60'
                  }`}
                >
                  <span className="text-4xl mb-2">{badge.icon}</span>
                  <h4 className="font-black text-sm text-slate-800">{badge.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{badge.desc}</p>
                  <span
                    className={`mt-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      badge.unlocked
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {badge.unlocked ? 'Débloqué ✨' : 'Verrouillé'}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Onglet Profil / Compte */}
        {currentTab === 'profile' && (
          <section className="max-w-md mx-auto py-4">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-lg text-center relative">
              <button
                onClick={() => setIsAuthModalOpen(true)}
                title="Modifier mon profil"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <Edit3 className="w-4 h-4" />
              </button>

              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-pink-400 to-rose-500 p-1 mb-4 shadow-xl shadow-pink-500/20">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-4xl">
                  {profile?.avatar_url || '🦊'}
                </div>
              </div>

              <h3 className="text-xl font-black text-slate-800">
                {profile?.username || 'Élève'}
              </h3>
              <p className="text-xs font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-full inline-block mt-1">
                Élève de {gradeLevel} {role === 'parent' ? '• Compte Parent lié' : ''}
              </p>

              <div className="grid grid-cols-3 gap-2 my-6 pt-4 border-t border-slate-100">
                <div className="p-2 rounded-2xl bg-amber-50">
                  <div className="text-lg font-black text-amber-700">{profile?.stars ?? 140}</div>
                  <div className="text-[11px] font-bold text-amber-900">Étoiles</div>
                </div>
                <div className="p-2 rounded-2xl bg-orange-50">
                  <div className="text-lg font-black text-orange-700">{profile?.streak_days ?? 4} j</div>
                  <div className="text-[11px] font-bold text-orange-900">Série</div>
                </div>
                <div className="p-2 rounded-2xl bg-rose-50">
                  <div className="text-lg font-black text-rose-700">{profile?.hearts ?? 5} / 5</div>
                  <div className="text-[11px] font-bold text-rose-900">Vies</div>
                </div>
              </div>

              {/* Raccourci vers Espace Parents */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => {
                    if (soundEnabled) playBubblePop(1.1);
                    setIsParentZoneOpen(true);
                  }}
                  className="w-full py-3 px-4 rounded-2xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  <span>Ouvrir l'Espace Parents (Bilan & Réglages)</span>
                </button>

                <div className="flex gap-2">
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="flex-1 py-2.5 px-3 rounded-full border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors"
                  >
                    Changer de profil
                  </button>
                  <button
                    onClick={async () => {
                      if (soundEnabled) playBubblePop(0.9);
                      await signOut();
                    }}
                    className="py-2.5 px-4 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Quitter</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Modale Matière */}
      <SubjectModal
        subject={selectedSubject}
        soundEnabled={soundEnabled}
        onClose={() => setSelectedSubject(null)}
        onStartChapter={handleStartChapter}
      />

      {/* Modale Quiz interactif */}
      <QuickQuizModal
        chapter={activeChapter?.chapter || null}
        subject={activeChapter?.subject || null}
        soundEnabled={soundEnabled}
        onClose={() => setActiveChapter(null)}
        onComplete={handleQuizComplete}
      />

      {/* Modale Authentification Élève / Parent */}
      <AuthModal
        isOpen={isAuthModalOpen}
        soundEnabled={soundEnabled}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* Modale Tableau de bord Parent */}
      <ParentZoneModal
        isOpen={isParentZoneOpen}
        soundEnabled={soundEnabled}
        onClose={() => setIsParentZoneOpen(false)}
      />

      {/* Barre de navigation inférieure */}
      <BottomNav
        currentTab={currentTab}
        soundEnabled={soundEnabled}
        onSelectTab={(tab) => setCurrentTab(tab)}
      />
    </div>
  );
}
