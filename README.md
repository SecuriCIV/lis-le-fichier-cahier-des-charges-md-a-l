# 🎈 POHPOH — MVP

Application ludo-éducative moderne conçue avec **Next.js 16**, **TypeScript**, **Tailwind CSS v4** et **Supabase**.

---

## ✨ Fonctionnalités du MVP

1. **Design pétillant & ludique** :
   - Nuage de bulles de matières flottantes avec animations douces et effets de reflet vitré (*glossy*).
   - Boutons ronds avec effet 3D relief tactile.
   - Effets sonores intégrés synthétisés par l'API Web Audio (aucun fichier MP3 lourd requis, bruit de "pop" de bulle et carillon de victoire).
   - Pluie de confettis (`canvas-confetti`) lors de la réussite d'un défi.

2. **Écran d'accueil & Bulles de matières** :
   - Mathématiques 📐 (Calcul mental, Formes & Géométrie)
   - Français 📖 (Accords, Synonymes, Conjugaison)
   - Sciences & Nature 🔬 (Système Solaire, Écologie)
   - Histoire & Géo 🌍 (Châteaux forts, Continents)
   - Anglais 🇬🇧 (Animals & Colors)
   - Défis & Énigmes 🧩 (Suites logiques)

3. **Parcours d'apprentissage interactif** :
   - Modale détaillée par matière avec liste des chapitres et progression.
   - Quiz interactif avec validation immédiate, indices et explications bienveillantes.
   - Système de récompenses : Étoiles ⭐, Séries de jours (Streak) 🔥, Cœurs/Vies ❤️.
   - Sélecteur de niveau de classe (CP, CE1, CE2, CM1, CM2, 6ème).

4. **Architecture Supabase** :
   - Modèle de données complet disponible dans `supabase/schema.sql` (tables `profiles`, `subjects`, `chapters`, `quiz_questions`, `user_progress`).
   - Client Supabase typé dans `src/lib/supabase.ts`.
   - Fonctionne en mode autonome par défaut avec des données pédagogiques prêtes à l'emploi.

---

## 🚀 Démarrage local

```bash
# Installation des dépendances
npm install

# Lancement du serveur de développement
npm run dev

# Construction pour la production
npm run build
```

L'application est accessible sur [http://localhost:3000](http://localhost:3000).

---

## 🗄️ Configuration Supabase

1. Créez un projet sur [Supabase](https://supabase.com).
2. Exécutez le script SQL situé dans `supabase/schema.sql` dans l'éditeur SQL de votre projet Supabase.
3. Copiez vos identifiants dans un fichier `.env.local` :
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://<votre-id>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<votre-cle-anon>
   ```
