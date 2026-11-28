import { Subject, QuizQuestion } from '@/types/database';

export const INITIAL_SUBJECTS: Subject[] = [
  {
    id: 'sub-maths',
    slug: 'maths',
    title: 'Mathématiques',
    tagline: 'Calcul rapide, géométrie & super-problèmes !',
    icon: 'Calculator',
    color: '#FF5A79',
    bgGradient: 'from-rose-400 via-pink-500 to-red-500',
    textColor: 'text-rose-600',
    accentColor: 'bg-rose-500',
    bubbleSize: 'lg',
    totalChapters: 3,
    completedChapters: 2,
    badge: 'Niveau 3 ⭐',
    chapters: [
      {
        id: 'math-chap-1',
        subject_id: 'sub-maths',
        title: 'Le Super-Calcul mental',
        description: 'Multiplications, additions magiques et astuces',
        level: 1,
        unlocked: true,
        score: 100,
        questions_count: 3
      },
      {
        id: 'math-chap-2',
        subject_id: 'sub-maths',
        title: 'Les Formes géométriques',
        description: 'Triangles, carrés, angles et mystères',
        level: 2,
        unlocked: true,
        score: 80,
        questions_count: 3
      },
      {
        id: 'math-chap-3',
        subject_id: 'sub-maths',
        title: 'Les Défis des Pirates',
        description: 'Partages de trésors et fractions secrètes',
        level: 3,
        unlocked: false,
        questions_count: 3
      }
    ]
  },
  {
    id: 'sub-francais',
    slug: 'francais',
    title: 'Français',
    tagline: 'Mots magiques, orthographe & contes passionnants',
    icon: 'BookOpen',
    color: '#3B82F6',
    bgGradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    textColor: 'text-blue-600',
    accentColor: 'bg-blue-500',
    bubbleSize: 'lg',
    totalChapters: 3,
    completedChapters: 1,
    badge: 'Populaire 🔥',
    chapters: [
      {
        id: 'fr-chap-1',
        subject_id: 'sub-francais',
        title: 'L\'accord du participe passé',
        description: 'Ne te fais plus jamais piéger avec être et avoir !',
        level: 1,
        unlocked: true,
        score: 90,
        questions_count: 3
      },
      {
        id: 'fr-chap-2',
        subject_id: 'sub-francais',
        title: 'Le trésor des Synonymes',
        description: 'Enrichis ton vocabulaire avec panache',
        level: 2,
        unlocked: true,
        score: 0,
        questions_count: 3
      },
      {
        id: 'fr-chap-3',
        subject_id: 'sub-francais',
        title: 'Conjugaison Express',
        description: 'Futur, imparfait et passé simple en un clin d\'œil',
        level: 3,
        unlocked: false,
        questions_count: 3
      }
    ]
  },
  {
    id: 'sub-sciences',
    slug: 'sciences',
    title: 'Sciences & Nature',
    tagline: 'Le système solaire, la biodiversité & les inventions',
    icon: 'Sparkles',
    color: '#10B981',
    bgGradient: 'from-emerald-400 via-teal-500 to-cyan-600',
    textColor: 'text-emerald-600',
    accentColor: 'bg-emerald-500',
    bubbleSize: 'md',
    totalChapters: 3,
    completedChapters: 1,
    badge: 'Découverte 🚀',
    chapters: [
      {
        id: 'sci-chap-1',
        subject_id: 'sub-sciences',
        title: 'Voyage dans le Système Solaire',
        description: 'Planètes rocheuses, gazeuses et étoiles filantes',
        level: 1,
        unlocked: true,
        score: 100,
        questions_count: 3
      },
      {
        id: 'sci-chap-2',
        subject_id: 'sub-sciences',
        title: 'Les super-pouvoirs des plantes',
        description: 'Photosynthèse et respiration de la Terre',
        level: 2,
        unlocked: false,
        questions_count: 3
      }
    ]
  },
  {
    id: 'sub-histoire-geo',
    slug: 'histoire-geo',
    title: 'Histoire & Géo',
    tagline: 'Grands explorateurs, châteaux et continents',
    icon: 'Globe',
    color: '#F59E0B',
    bgGradient: 'from-amber-400 via-orange-500 to-yellow-500',
    textColor: 'text-amber-600',
    accentColor: 'bg-amber-500',
    bubbleSize: 'md',
    totalChapters: 2,
    completedChapters: 0,
    chapters: [
      {
        id: 'hg-chap-1',
        subject_id: 'sub-histoire-geo',
        title: 'Au temps des Châteaux Forts',
        description: 'Chevaliers, pont-levis et vie au Moyen Âge',
        level: 1,
        unlocked: true,
        score: 0,
        questions_count: 3
      },
      {
        id: 'hg-chap-2',
        subject_id: 'sub-histoire-geo',
        title: 'Les 5 Continents & Océans',
        description: 'Navigue d\'un océan à l\'autre sans te perdre',
        level: 2,
        unlocked: false,
        questions_count: 3
      }
    ]
  },
  {
    id: 'sub-anglais',
    slug: 'anglais',
    title: 'Anglais',
    tagline: 'Hello world! Parle anglais en t\'amusant',
    icon: 'Smile',
    color: '#8B5CF6',
    bgGradient: 'from-fuchsia-400 via-purple-500 to-violet-600',
    textColor: 'text-purple-600',
    accentColor: 'bg-purple-500',
    bubbleSize: 'sm',
    totalChapters: 2,
    completedChapters: 1,
    badge: 'Fun ✨',
    chapters: [
      {
        id: 'en-chap-1',
        subject_id: 'sub-anglais',
        title: 'Colors & Animals',
        description: 'Red, blue, elephant and playful kittens!',
        level: 1,
        unlocked: true,
        score: 100,
        questions_count: 3
      },
      {
        id: 'en-chap-2',
        subject_id: 'sub-anglais',
        title: 'Food & Yummy treats',
        description: 'Apples, pancakes and delicious ice cream',
        level: 2,
        unlocked: false,
        questions_count: 3
      }
    ]
  },
  {
    id: 'sub-arts',
    slug: 'arts',
    title: 'Défis & Énigmes',
    tagline: 'Jeux de logique, casse-têtes et créativité',
    icon: 'Puzzle',
    color: '#EC4899',
    bgGradient: 'from-pink-400 via-rose-400 to-amber-400',
    textColor: 'text-pink-600',
    accentColor: 'bg-pink-500',
    bubbleSize: 'sm',
    totalChapters: 2,
    completedChapters: 0,
    chapters: [
      {
        id: 'art-chap-1',
        subject_id: 'sub-arts',
        title: 'Les Suites Logiques',
        description: 'Trouve le prochain symbole avant la fin du sablier !',
        level: 1,
        unlocked: true,
        score: 0,
        questions_count: 3
      }
    ]
  }
];

export const SAMPLE_QUIZZES: Record<string, QuizQuestion[]> = {
  'math-chap-1': [
    {
      id: 'q1',
      chapter_id: 'math-chap-1',
      question: 'Combien font 7 × 8 ?',
      options: ['54', '56', '64', '58'],
      correct_answer: 1,
      explanation: 'Bravo ! 7 × 8 = 56. Une super astuce : 5, 6, 7, 8 -> 56 = 7 × 8 !',
      hint: 'C\'est juste un peu moins que 60.'
    },
    {
      id: 'q2',
      chapter_id: 'math-chap-1',
      question: 'Si j\'ai 3 paquets de 12 bonbons, combien ai-je de bonbons ?',
      options: ['32', '34', '36', '42'],
      correct_answer: 2,
      explanation: 'Exactement ! 3 × 12 = 36 bonbons en tout !',
      hint: 'Fais 3 × 10 puis ajoute 3 × 2.'
    },
    {
      id: 'q3',
      chapter_id: 'math-chap-1',
      question: 'Quel est le double de 45 ?',
      options: ['80', '85', '90', '95'],
      correct_answer: 2,
      explanation: 'Super champion ! 45 + 45 = 90 !',
      hint: '40 + 40 = 80, et 5 + 5 = ?'
    }
  ],
  'fr-chap-1': [
    {
      id: 'fq1',
      chapter_id: 'fr-chap-1',
      question: 'Complète : « Les hirondelles sont ... pour l\'hiver. »',
      options: ['parti', 'parties', 'partie', 'partis'],
      correct_answer: 1,
      explanation: 'Parfait ! L\'auxiliaire être s\'accorde avec le sujet : « les hirondelles » (féminin pluriel), donc « parties » !',
      hint: 'Les hirondelles est un nom féminin pluriel.'
    },
    {
      id: 'fq2',
      chapter_id: 'fr-chap-1',
      question: 'Quel mot est un synonyme de « joyeux » ?',
      options: ['Triste', 'Gai', 'Colérique', 'Lent'],
      correct_answer: 1,
      explanation: 'Tout à fait ! Gai et joyeux expriment le bonheur !',
      hint: 'Cela signifie plein de bonne humeur.'
    }
  ],
  'sci-chap-1': [
    {
      id: 'sq1',
      chapter_id: 'sci-chap-1',
      question: 'Quelle est la planète la plus proche du Soleil ?',
      options: ['Vénus', 'Mars', 'Mercure', 'Jupiter'],
      correct_answer: 2,
      explanation: 'Génial ! Mercure est la plus petite et la plus proche de notre étoile le Soleil.',
      hint: 'Son nom commence par la lettre M et n\'est pas la planète rouge.'
    }
  ],
  'en-chap-1': [
    {
      id: 'eq1',
      chapter_id: 'en-chap-1',
      question: 'Comment dit-on « chat » en anglais ?',
      options: ['Dog', 'Cat', 'Bird', 'Rabbit'],
      correct_answer: 1,
      explanation: 'Well done! A cat says meow!',
      hint: 'Ça commence par un C et a 3 lettres.'
    }
  ]
};
