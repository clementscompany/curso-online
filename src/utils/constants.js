// ============================================================
// Application constants
// ============================================================

export const APP_NAME = 'IPIB Code';
export const APP_FULL_NAME = 'Instituto Politecnico Industrial de Benguela';

export const STORAGE_KEYS = {
  token: 'ipib.auth.token',
  user: 'ipib.auth.user',
  remember: 'ipib.auth.remember',
  theme: 'ipib.ui.theme',
};

export const DIFFICULTIES = ['Iniciante', 'Intermedio', 'Avancado'];

export const DIFFICULTY_VARIANT = {
  Iniciante: 'success',
  Intermedio: 'warning',
  Avancado: 'danger',
};

export const COURSE_CATEGORIES = [
  'Fundamentos',
  'Web',
  'Backend',
  'Dados',
  'Mobile',
  'Algoritmos',
];

export const CHALLENGE_CATEGORIES = ['Algoritmos', 'Strings', 'Arrays', 'Logica', 'Web'];

export const ROUTES = {
  home: '/',
  login: '/entrar',
  register: '/registar',
  dashboard: '/painel',
  courses: '/cursos',
  courseDetails: (id = ':courseId') => `/cursos/${id}`,
  lesson: (courseId = ':courseId', lessonId = ':lessonId') => `/cursos/${courseId}/licoes/${lessonId}`,
  editor: '/editor',
  challenges: '/desafios',
  ranking: '/ranking',
  certificates: '/certificados',
  profile: '/perfil',
  settings: '/configuracoes',
};

export const LEVEL_STEP = 1000; // XP required per level

export const LANGUAGE_OPTIONS = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
  { value: 'python', label: 'Python' },
];

export const MOTION = {
  fadeUp: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1 },
  },
  easeOut: [0.16, 1, 0.3, 1],
};

export const staggerContainer = (stagger = 0.08, delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
