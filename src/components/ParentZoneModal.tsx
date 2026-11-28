'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ShieldCheck, 
  BarChart3, 
  Clock, 
  Award, 
  Settings, 
  UserCheck, 
  LogOut, 
  Save,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { playBubblePop, playSuccessChime } from '@/lib/soundEffects';

interface ParentZoneModalProps {
  isOpen: boolean;
  soundEnabled: boolean;
  onClose: () => void;
}

const GRADES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème'];

export const ParentZoneModal: React.FC<ParentZoneModalProps> = ({
  isOpen,
  soundEnabled,
  onClose,
}) => {
  const { profile, updateProfile, signOut, switchRole } = useAuth();
  const [activeTab, setActiveTab] = useState<'stats' | 'settings'>('stats');
  const [gradeLevel, setGradeLevel] = useState(profile?.grade_level || 'CM1');
  const [parentPin, setParentPin] = useState(profile?.parent_pin || '1234');
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (soundEnabled) playSuccessChime();
    await updateProfile({
      grade_level: gradeLevel,
      parent_pin: parentPin,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleSwitchToStudent = () => {
    if (soundEnabled) playBubblePop(1.1);
    switchRole('student');
    onClose();
  };

  const handleSignOut = async () => {
    if (soundEnabled) playBubblePop(0.9);
    await signOut();
    onClose();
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
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10"
        >
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-800 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-transform active:scale-90"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-1 text-xs font-bold uppercase tracking-wider text-purple-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Tableau de bord Parental • POHPOH</span>
            </div>
            <h3 className="text-2xl font-black">
              Suivi & Accompagnement
            </h3>
            <p className="text-xs text-purple-200 mt-1">
              Élève suivi : <strong className="text-white">{profile?.username || 'Élève'}</strong> ({profile?.grade_level || 'CM1'})
            </p>

            {/* Navigation Tabs */}
            <div className="flex gap-2 mt-4 pt-3 border-t border-white/20">
              <button
                onClick={() => {
                  if (soundEnabled) playBubblePop(1.1);
                  setActiveTab('stats');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === 'stats'
                    ? 'bg-white text-purple-900 shadow-md'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Statistiques & Bilan</span>
              </button>
              <button
                onClick={() => {
                  if (soundEnabled) playBubblePop(1.1);
                  setActiveTab('settings');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === 'settings'
                    ? 'bg-white text-purple-900 shadow-md'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Contrôles & Paramètres</span>
              </button>
            </div>
          </div>

          {/* Tab 1: Stats */}
          {activeTab === 'stats' && (
            <div className="p-6 max-h-[65vh] overflow-y-auto space-y-6">
              {/* KPIs */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                  <div className="flex items-center justify-center text-amber-500 mb-1">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="text-xl font-black text-slate-800">{profile?.stars || 140}</div>
                  <div className="text-[11px] font-bold text-slate-500">Étoiles acquises</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                  <div className="flex items-center justify-center text-blue-500 mb-1">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="text-xl font-black text-slate-800">42 min</div>
                  <div className="text-[11px] font-bold text-slate-500">Temps cette semaine</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                  <div className="flex items-center justify-center text-emerald-500 mb-1">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="text-xl font-black text-slate-800">88%</div>
                  <div className="text-[11px] font-bold text-slate-500">Taux de réussite</div>
                </div>
              </div>

              {/* Détails par matière */}
              <div>
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider mb-3">
                  Niveau d'avancement par matière
                </h4>
                <div className="space-y-3">
                  {[
                    { name: 'Mathématiques', score: 90, color: 'bg-rose-500' },
                    { name: 'Français', score: 85, color: 'bg-blue-500' },
                    { name: 'Sciences & Nature', score: 95, color: 'bg-emerald-500' },
                    { name: 'Histoire & Géo', score: 70, color: 'bg-amber-500' },
                    { name: 'Anglais', score: 100, color: 'bg-purple-500' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 mb-1.5">
                        <span>{item.name}</span>
                        <span>{item.score}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommandation pédagogique */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
                <span className="font-bold">💡 Recommandation POHPOH :</span>
                <p className="mt-1">
                  {profile?.username || 'Votre enfant'} excelle en Anglais et en Sciences ! Une petite révision des fractions en Mathématiques ce week-end permettra de consolider ses acquis.
                </p>
              </div>
            </div>
          )}

          {/* Tab 2: Settings */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="p-6 space-y-5">
              {isSaved && (
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Paramètres enregistrés avec succès !</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                  Niveau scolaire assigné à l'enfant :
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {GRADES.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGradeLevel(g)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all ${
                        gradeLevel === g
                          ? 'bg-purple-700 text-white shadow-md'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Code PIN Parental (4 chiffres) :
                </label>
                <input
                  type="password"
                  maxLength={4}
                  value={parentPin}
                  onChange={(e) => setParentPin(e.target.value)}
                  className="w-32 px-3 py-2 text-center text-lg tracking-widest font-black rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Utilisé pour sécuriser l'accès aux paramètres et statistiques.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-round-3d w-full py-3 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-purple-700/20"
                >
                  <Save className="w-4 h-4" />
                  <span>Enregistrer les modifications</span>
                </button>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSwitchToStudent}
                  className="px-4 py-2 rounded-full border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 flex items-center gap-1.5"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Repasser en mode Élève</span>
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-4 py-2 rounded-full bg-rose-50 text-rose-600 text-xs font-bold hover:bg-rose-100 flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Se déconnecter</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
