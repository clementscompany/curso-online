import { courseCover, personAvatar, heroIllustration } from '@/utils/images';
import { formatDate } from '@/utils/formatters';

// ============================================================
// Demo dataset
// In a real deployment these payloads come from the IPIB Code API.
// They are kept here so the interface can be evaluated end-to-end.
// ============================================================

// ---------- Current student ----------
export const currentUser = {
  id: 'u-001',
  name: 'Ana Domingos',
  firstName: 'Ana',
  email: 'ana.domingos@ipib.ao',
  studentNumber: '20231456',
  course: 'Informatica de Gestao',
  year: 3,
  avatar: personAvatar('young african female student with curly hair, smiling, university campus'),
  cover: heroIllustration(),
  level: 12,
  xp: 11680,
  streak: 14,
  rank: 3,
  studyHours: 148,
  completedCourses: 5,
  completedLessons: 64,
  completedChallenges: 27,
  bio: 'Estudante de Informatica de Gestao no IPIB. Apaixonada por desenvolvimento web e analise de dados.',
  location: 'Benguela, Angola',
  joinedAt: '2023-09-04',
  social: { github: '@anadomingos', linkedin: 'in/anadomingos' },
  skills: [
    { name: 'JavaScript', level: 82 },
    { name: 'React', level: 68 },
    { name: 'HTML & CSS', level: 90 },
    { name: 'Python', level: 55 },
    { name: 'SQL', level: 61 },
    { name: 'Git', level: 72 },
  ],
  achievements: [
    { id: 'a1', title: 'Primeira Semana', description: 'Completou 7 dias consecutivos', icon: 'flame', unlockedAt: '2024-02-11' },
    { id: 'a2', title: 'Mestre do JavaScript', description: 'Concluiu o curso de JavaScript Fundamentos', icon: 'code', unlockedAt: '2024-04-02' },
    { id: 'a3', title: 'TOP 3', description: 'Alcancou o Top 3 do ranking global', icon: 'trophy', unlockedAt: '2024-05-19' },
    { id: 'a4', title: 'Resolvedor', description: 'Resolveu 25 desafios', icon: 'target', unlockedAt: '2024-06-08' },
  ],
};

// ---------- Courses ----------
export const courses = [
  {
    id: 'js-fundamentos',
    title: 'JavaScript Fundamentos',
    subtitle: 'Domina a linguagem da web desde o zero',
    description:
      'Aprende os blocos essenciais do JavaScript: variaveis, tipos de dados, funcoes, condicoes, ciclos e objetos atraves de exemplos praticos e exercicios interativos.',
    category: 'Fundamentos',
    difficulty: 'Iniciante',
    duration: 14,
    lessonsCount: 42,
    studentsCount: 2480,
    rating: 4.9,
    reviewsCount: 318,
    progress: 72,
    enrolled: true,
    image: courseCover('javascript'),
    teacher: {
      name: 'Eng. Paulo Mussunda',
      role: 'Professor de Programacao',
      avatar: personAvatar('african male engineering teacher with glasses, shirt, professional'),
    },
    tags: ['JavaScript', 'Logica', 'ES6'],
    updatedAt: '2024-06-14',
    modules: [
      {
        id: 'm1',
        title: 'Primeiros Passos',
        lessons: [
          { id: 'l1', title: 'O que e o JavaScript?', duration: 9, type: 'video', completed: true },
          { id: 'l2', title: 'Ambiente de desenvolvimento', duration: 12, type: 'video', completed: true },
          { id: 'l3', title: 'Variaveis e tipos de dados', duration: 15, type: 'article', completed: true },
          { id: 'l4', title: 'Exercicio: variaveis', duration: 10, type: 'exercise', completed: true },
        ],
      },
      {
        id: 'm2',
        title: 'Controlo de Fluxo',
        lessons: [
          { id: 'l5', title: 'Condicoes if / else', duration: 14, type: 'video', completed: true },
          { id: 'l6', title: 'Operador ternario', duration: 8, type: 'article', completed: true },
          { id: 'l7', title: 'Ciclos for e while', duration: 18, type: 'video', completed: false },
          { id: 'l8', title: 'Exercicio: tabuada', duration: 12, type: 'exercise', completed: false },
        ],
      },
      {
        id: 'm3',
        title: 'Funcoes e Objetos',
        lessons: [
          { id: 'l9', title: 'Declaracao de funcoes', duration: 16, type: 'video', completed: false },
          { id: 'l10', title: 'Arrow functions', duration: 11, type: 'article', completed: false },
          { id: 'l11', title: 'Objetos e arrays', duration: 20, type: 'video', completed: false },
          { id: 'l12', title: 'Projeto: lista de tarefas', duration: 25, type: 'project', completed: false },
        ],
      },
    ],
    resources: [
      { id: 'r1', title: 'Cheatsheet JavaScript', type: 'pdf', size: '1.2 MB' },
      { id: 'r2', title: 'Codigo fonte das aulas', type: 'zip', size: '480 KB' },
      { id: 'r3', title: 'Exercicios complementares', type: 'pdf', size: '760 KB' },
    ],
    reviews: [
      { id: 'rv1', name: 'Carlos Mateus', avatar: personAvatar('african male student, casual shirt'), rating: 5, comment: 'Explicacoes muito claras. Passei do zero ao meu primeiro projeto em duas semanas.', date: '2024-05-28' },
      { id: 'rv2', name: 'Joana Ferraz', avatar: personAvatar('african female student with braids'), rating: 5, comment: 'Os exercicios interativos fazem toda a diferenca. Recomendo!', date: '2024-05-12' },
      { id: 'rv3', name: 'Bruno Kiala', avatar: personAvatar('young man wearing hoodie'), rating: 4, comment: 'Otimo ritmo. Gostaria de mais desafios avancados no final.', date: '2024-04-30' },
    ],
  },
  {
    id: 'html-css-moderno',
    title: 'HTML & CSS Moderno',
    subtitle: 'Constroi interfaces bonitas e responsivas',
    description:
      'Estrutura semantica, Flexbox, Grid, animacoes e design responsivo. Ao final teras construido um website completo para o teu portfolio.',
    category: 'Web',
    difficulty: 'Iniciante',
    duration: 12,
    lessonsCount: 36,
    studentsCount: 3120,
    rating: 4.8,
    reviewsCount: 402,
    progress: 100,
    enrolled: true,
    image: courseCover('html css web design'),
    teacher: {
      name: 'Prof. Maria Cassule',
      role: 'Especialista Frontend',
      avatar: personAvatar('african female teacher, professional blazer, friendly'),
    },
    tags: ['HTML5', 'CSS3', 'Responsivo'],
    updatedAt: '2024-05-30',
    modules: [
      {
        id: 'm1',
        title: 'Estrutura da Web',
        lessons: [
          { id: 'l1', title: 'Tags e semantica', duration: 12, type: 'video', completed: true },
          { id: 'l2', title: 'Formularios acessiveis', duration: 14, type: 'article', completed: true },
          { id: 'l3', title: 'Exercicio: pagina pessoal', duration: 15, type: 'exercise', completed: true },
        ],
      },
      {
        id: 'm2',
        title: 'Layout com CSS',
        lessons: [
          { id: 'l4', title: 'Flexbox na pratica', duration: 18, type: 'video', completed: true },
          { id: 'l5', title: 'CSS Grid', duration: 16, type: 'video', completed: true },
          { id: 'l6', title: 'Media queries', duration: 12, type: 'article', completed: true },
          { id: 'l7', title: 'Projeto: landing page', duration: 30, type: 'project', completed: true },
        ],
      },
    ],
    resources: [
      { id: 'r1', title: 'Guia de Grid', type: 'pdf', size: '980 KB' },
      { id: 'r2', title: 'Templates HTML', type: 'zip', size: '320 KB' },
    ],
    reviews: [
      { id: 'rv1', name: 'Tania Neves', avatar: personAvatar('african woman smiling'), rating: 5, comment: 'A melhor introducao a CSS que ja vi.', date: '2024-05-20' },
      { id: 'rv2', name: 'Miguel Sanches', avatar: personAvatar('young african man'), rating: 4, comment: 'Muito bom, projetos bem escolhidos.', date: '2024-05-02' },
    ],
  },
  {
    id: 'react-essencial',
    title: 'React Essencial',
    subtitle: 'Componentes, estado e rotas',
    description:
      'Constroi aplicacoes modernas com componentes reutilizaveis, hooks, gestao de estado e routing. Inclui projeto final de dashboard.',
    category: 'Web',
    difficulty: 'Intermedio',
    duration: 20,
    lessonsCount: 54,
    studentsCount: 1860,
    rating: 4.9,
    reviewsCount: 214,
    progress: 46,
    enrolled: true,
    image: courseCover('react javascript framework'),
    teacher: {
      name: 'Eng. Nelson Sapalo',
      role: 'Software Engineer',
      avatar: personAvatar('african male software engineer, modern office'),
    },
    tags: ['React', 'Hooks', 'SPA'],
    updatedAt: '2024-06-22',
    modules: [
      {
        id: 'm1',
        title: 'Fundamentos do React',
        lessons: [
          { id: 'l1', title: 'JSX e componentes', duration: 15, type: 'video', completed: true },
          { id: 'l2', title: 'Props e composicao', duration: 13, type: 'video', completed: true },
          { id: 'l3', title: 'Exercicio: card de perfil', duration: 14, type: 'exercise', completed: true },
        ],
      },
      {
        id: 'm2',
        title: 'Estado e Efeitos',
        lessons: [
          { id: 'l4', title: 'useState em detalhe', duration: 17, type: 'video', completed: true },
          { id: 'l5', title: 'useEffect e ciclo de vida', duration: 19, type: 'video', completed: false },
          { id: 'l6', title: 'Custom hooks', duration: 16, type: 'article', completed: false },
        ],
      },
      {
        id: 'm3',
        title: 'Aplicacao Real',
        lessons: [
          { id: 'l7', title: 'React Router', duration: 18, type: 'video', completed: false },
          { id: 'l8', title: 'Consumo de API com Axios', duration: 20, type: 'video', completed: false },
          { id: 'l9', title: 'Projeto: dashboard', duration: 40, type: 'project', completed: false },
        ],
      },
    ],
    resources: [
      { id: 'r1', title: 'Documentacao de referencia', type: 'link', size: '-' },
      { id: 'r2', title: 'Repositorio do projeto', type: 'zip', size: '2.4 MB' },
    ],
    reviews: [
      { id: 'rv1', name: 'Helder Braga', avatar: personAvatar('african male student'), rating: 5, comment: 'Conteudo profundo e bem estruturado. Excelente.', date: '2024-06-10' },
      { id: 'rv2', name: 'Ruth Chilombo', avatar: personAvatar('african woman professional'), rating: 5, comment: 'Finalmente entendi os hooks!', date: '2024-06-01' },
    ],
  },
  {
    id: 'python-iniciacao',
    title: 'Python: Iniciacao',
    subtitle: 'Programa os teus primeiros scripts',
    description:
      'Sintaxe simples, estruturas de dados, ficheiros e automacao. Ideal para quem quer entrar no mundo da ciencia de dados.',
    category: 'Fundamentos',
    difficulty: 'Iniciante',
    duration: 16,
    lessonsCount: 44,
    studentsCount: 2740,
    rating: 4.7,
    reviewsCount: 356,
    progress: 28,
    enrolled: true,
    image: courseCover('python programming language'),
    teacher: {
      name: 'Prof. Joaquim Lemos',
      role: 'Professor de Ciencia de Dados',
      avatar: personAvatar('older african male professor, beard, glasses'),
    },
    tags: ['Python', 'Automacao', 'Dados'],
    updatedAt: '2024-06-05',
    modules: [
      {
        id: 'm1',
        title: 'Bases da Linguagem',
        lessons: [
          { id: 'l1', title: 'Instalacao e primeiro script', duration: 10, type: 'video', completed: true },
          { id: 'l2', title: 'Variaveis e input', duration: 12, type: 'video', completed: true },
          { id: 'l3', title: 'Exercicio: calculadora', duration: 14, type: 'exercise', completed: false },
        ],
      },
      {
        id: 'm2',
        title: 'Estruturas de Dados',
        lessons: [
          { id: 'l4', title: 'Listas e tuplos', duration: 16, type: 'video', completed: false },
          { id: 'l5', title: 'Dicionarios', duration: 15, type: 'video', completed: false },
          { id: 'l6', title: 'Ficheiros e JSON', duration: 18, type: 'article', completed: false },
        ],
      },
    ],
    resources: [{ id: 'r1', title: 'Notebooks de exemplo', type: 'zip', size: '1.1 MB' }],
    reviews: [
      { id: 'rv1', name: 'Ivone Catumbela', avatar: personAvatar('african female student'), rating: 5, comment: 'Muito pratico e acessivel.', date: '2024-05-30' },
    ],
  },
  {
    id: 'algoritmos-estruturas',
    title: 'Algoritmos e Estruturas de Dados',
    subtitle: 'Pensa como um engenheiro',
    description:
      'Complexidade, recursao, ordenacao, pesquisa, listas ligadas, pilhas, filas e arvores com resolucao guiada de problemas.',
    category: 'Algoritmos',
    difficulty: 'Avancado',
    duration: 24,
    lessonsCount: 60,
    studentsCount: 980,
    rating: 4.9,
    reviewsCount: 128,
    progress: 0,
    enrolled: false,
    image: courseCover('algorithms data structures abstract'),
    teacher: {
      name: 'Eng. Sandra Ekuikui',
      role: 'Engenheira de Software',
      avatar: personAvatar('african female engineer, confident, professional'),
    },
    tags: ['Algoritmos', 'Complexidade', 'Estruturas'],
    updatedAt: '2024-06-18',
    modules: [
      {
        id: 'm1',
        title: 'Analise de Algoritmos',
        lessons: [
          { id: 'l1', title: 'Notacao Big O', duration: 18, type: 'video', completed: false },
          { id: 'l2', title: 'Recursao', duration: 20, type: 'video', completed: false },
        ],
      },
      {
        id: 'm2',
        title: 'Ordenacao e Pesquisa',
        lessons: [
          { id: 'l3', title: 'Bubble, Insertion e Merge sort', duration: 26, type: 'video', completed: false },
          { id: 'l4', title: 'Pesquisa binaria', duration: 15, type: 'article', completed: false },
        ],
      },
    ],
    resources: [{ id: 'r1', title: 'Coleccao de problemas', type: 'pdf', size: '1.6 MB' }],
    reviews: [{ id: 'rv1', name: 'Alberto Nzuzi', avatar: personAvatar('african male student with cap'), rating: 5, comment: 'Desafiante mas recompensador.', date: '2024-06-02' }],
  },
  {
    id: 'sql-bases-dados',
    title: 'SQL e Bases de Dados',
    subtitle: 'Consulta e modela dados como um profissional',
    description:
      'Modelacao relacional, SELECT, JOINs, agregacao e otimizacao de consultas com exercicios sobre dados reais.',
    category: 'Dados',
    difficulty: 'Intermedio',
    duration: 18,
    lessonsCount: 40,
    studentsCount: 1520,
    rating: 4.8,
    reviewsCount: 176,
    progress: 0,
    enrolled: false,
    image: courseCover('sql database tables'),
    teacher: {
      name: 'Prof. Isabel Chissola',
      role: 'Analista de Dados',
      avatar: personAvatar('african female analyst, glasses, professional'),
    },
    tags: ['SQL', 'MySQL', 'Modelacao'],
    updatedAt: '2024-06-11',
    modules: [
      {
        id: 'm1',
        title: 'Fundamentos de SQL',
        lessons: [
          { id: 'l1', title: 'Tabelas e tipos', duration: 12, type: 'video', completed: false },
          { id: 'l2', title: 'SELECT e filtros', duration: 16, type: 'video', completed: false },
        ],
      },
      {
        id: 'm2',
        title: 'Consultas Avancadas',
        lessons: [
          { id: 'l3', title: 'JOINs explicados', duration: 22, type: 'video', completed: false },
          { id: 'l4', title: 'Agregacao e GROUP BY', duration: 18, type: 'article', completed: false },
        ],
      },
    ],
    resources: [{ id: 'r1', title: 'Base de dados de pratica', type: 'zip', size: '900 KB' }],
    reviews: [{ id: 'rv1', name: 'Nadia Fortunato', avatar: personAvatar('african woman student'), rating: 5, comment: 'Finalmente percebi os JOINs.', date: '2024-06-08' }],
  },
];

// ---------- Full lesson content (for the Lesson page) ----------
export const lessonContents = {
  'default-1': {
    id: 'default-1',
    courseId: 'js-fundamentos',
    title: 'Ciclos for e while',
    module: 'Controlo de Fluxo',
    duration: 18,
    description:
      'Nesta aula vais aprender a repetir instrucoes de forma controlada usando os ciclos for e while.',
    video: {
      title: 'Introducao aos ciclos em JavaScript',
      poster: courseCover('javascript loops code editor'),
      duration: '18:24',
    },
    objectives: [
      'Compreender quando usar for, while e do...while',
      'Percorrer arrays e objetos',
      'Controlar ciclos com break e continue',
    ],
    content: [
      {
        type: 'paragraph',
        text: 'Um ciclo permite executar um bloco de codigo varias vezes sem o repetir manualmente. Em JavaScript existem tres estruturas principais: for, while e do...while.',
      },
      { type: 'heading', text: 'Ciclo for' },
      {
        type: 'paragraph',
        text: 'O ciclo for e ideal quando sabes quantas vezes queres repetir uma instrucao. Ele agrupa a inicializacao, a condicao e o incremento numa unica linha.',
      },
      {
        type: 'code',
        language: 'javascript',
        code: `// Imprime os numeros de 1 a 5\nfor (let i = 1; i <= 5; i++) {\n  console.log('Numero ' + i);\n}`,
      },
      { type: 'tip', text: 'Usa let na variavel do ciclo para evitar partilhar o valor entre iteracoes.' },
      { type: 'heading', text: 'Ciclo while' },
      {
        type: 'paragraph',
        text: 'O while repete enquanto a condicao for verdadeira. Usa-o quando nao sabes a partida quantas iteracoes vao ocorrer.',
      },
      {
        type: 'code',
        language: 'javascript',
        code: `let saldo = 100;\n\nwhile (saldo > 0) {\n  console.log('Saldo restante: ' + saldo);\n  saldo -= 30;\n}`,
      },
      {
        type: 'callout',
        text: 'Cuidado com ciclos infinitos: garante que a condicao eventualmente se torna falsa.',
      },
    ],
    codeExample: {
      language: 'javascript',
      code: `const frutas = ['manga', 'banana', 'ananas'];\n\nfor (const fruta of frutas) {\n  console.log('Eu gosto de ' + fruta);\n}`,
      explanation: 'O ciclo for...of percorre diretamente os elementos de um array.',
    },
    starterCode: `// Exercicio: soma os numeros de 1 a 10\nlet soma = 0;\n\n// Escreve aqui o teu ciclo\n\nconsole.log(soma); // esperado: 55`,
  },
};

// ---------- Challenges ----------
export const challenges = [
  { id: 'c1', title: 'Inverter uma String', description: 'Escreve uma funcao que devolve a string recebida invertida.', difficulty: 'Iniciante', xp: 50, estimatedTime: 10, category: 'Strings', completed: true, solves: 1820, starterCode: 'function inverter(texto) {\n  // o teu codigo\n}\n' },
  { id: 'c2', title: 'Numero Primo', description: 'Verifica se um numero inteiro e primo.', difficulty: 'Iniciante', xp: 60, estimatedTime: 12, category: 'Algoritmos', completed: true, solves: 1544, starterCode: 'function ePrimo(n) {\n  // o teu codigo\n}\n' },
  { id: 'c3', title: 'Soma de Array', description: 'Soma todos os elementos de um array sem usar reduce.', difficulty: 'Iniciante', xp: 40, estimatedTime: 8, category: 'Arrays', completed: true, solves: 2210, starterCode: 'function somar(numeros) {\n  // o teu codigo\n}\n' },
  { id: 'c4', title: 'FizzBuzz', description: 'Imprime Fizz, Buzz e FizzBuzz para multiplos de 3 e 5.', difficulty: 'Intermedio', xp: 90, estimatedTime: 15, category: 'Logica', completed: false, solves: 1320, starterCode: 'function fizzBuzz(n) {\n  // o teu codigo\n}\n' },
  { id: 'c5', title: 'Palindromo', description: 'Deteta se uma palavra e um palindromo ignorando maiusculas.', difficulty: 'Intermedio', xp: 80, estimatedTime: 14, category: 'Strings', completed: false, solves: 1105, starterCode: 'function ePalindromo(texto) {\n  // o teu codigo\n}\n' },
  { id: 'c6', title: 'Dois Somam', description: 'Encontra os indices de dois numeros cuja soma e o alvo.', difficulty: 'Intermedio', xp: 120, estimatedTime: 20, category: 'Arrays', completed: false, solves: 890, starterCode: 'function doisSomam(nums, alvo) {\n  // o teu codigo\n}\n' },
  { id: 'c7', title: 'Anagramas', description: 'Agrupa palavras que sejam anagramas umas das outras.', difficulty: 'Avancado', xp: 180, estimatedTime: 25, category: 'Strings', completed: false, solves: 540, starterCode: 'function agruparAnagramas(palavras) {\n  // o teu codigo\n}\n' },
  { id: 'c8', title: 'Maior Subarray', description: 'Devolve a soma maxima de um subarray contiguo (Kadane).', difficulty: 'Avancado', xp: 200, estimatedTime: 30, category: 'Algoritmos', completed: false, solves: 410, starterCode: 'function somaMaxima(nums) {\n  // o teu codigo\n}\n' },
  { id: 'c9', title: 'Validar Parenteses', description: 'Verifica se os parenteses estao balanceados numa expressao.', difficulty: 'Intermedio', xp: 110, estimatedTime: 18, category: 'Logica', completed: false, solves: 760, starterCode: 'function balanceado(expr) {\n  // o teu codigo\n}\n' },
];

// ---------- Ranking ----------
export const ranking = [
  { id: 'u-101', name: 'Carlos Mateus', studentNumber: '20230114', avatar: personAvatar('african male student, confident smile'), xp: 18420, level: 19, badges: ['Lenda', 'Streak 30'], course: 'Eng. Informatica' },
  { id: 'u-102', name: 'Joana Ferraz', studentNumber: '20230287', avatar: personAvatar('african female student with braids'), xp: 17260, level: 18, badges: ['Top Coder'], course: 'Informatica de Gestao' },
  { id: 'u-001', name: 'Ana Domingos', studentNumber: '20231456', avatar: currentUser.avatar, xp: 11680, level: 12, badges: ['Top 3', 'Mestre JS'], course: 'Informatica de Gestao' },
  { id: 'u-104', name: 'Bruno Kiala', studentNumber: '20231002', avatar: personAvatar('young man wearing hoodie'), xp: 10940, level: 11, badges: ['Persistente'], course: 'Eng. Informatica' },
  { id: 'u-105', name: 'Helder Braga', studentNumber: '20230981', avatar: personAvatar('african male student, casual'), xp: 10210, level: 11, badges: [], course: 'Telecomunicacoes' },
  { id: 'u-106', name: 'Ruth Chilombo', studentNumber: '20230765', avatar: personAvatar('african woman professional'), xp: 9740, level: 10, badges: ['Resolvedora'], course: 'Informatica de Gestao' },
  { id: 'u-107', name: 'Tania Neves', studentNumber: '20230644', avatar: personAvatar('african woman smiling'), xp: 9120, level: 10, badges: [], course: 'Eng. Informatica' },
  { id: 'u-108', name: 'Miguel Sanches', studentNumber: '20230510', avatar: personAvatar('young african man'), xp: 8640, level: 9, badges: ['Streak 7'], course: 'Telecomunicacoes' },
  { id: 'u-109', name: 'Ivone Catumbela', studentNumber: '20230433', avatar: personAvatar('african female student'), xp: 7980, level: 8, badges: [], course: 'Informatica de Gestao' },
  { id: 'u-110', name: 'Alberto Nzuzi', studentNumber: '20230298', avatar: personAvatar('african male student with cap'), xp: 7310, level: 8, badges: [], course: 'Eng. Informatica' },
];

// ---------- Certificates ----------
export const certificates = [
  { id: 'cert-1', courseId: 'html-css-moderno', title: 'HTML & CSS Moderno', issueDate: '2024-05-18', credentialId: 'IPIB-2024-00871', grade: 'Excelente (18/20)', hours: 12, teacher: 'Prof. Maria Cassule', status: 'valido' },
  { id: 'cert-2', courseId: 'python-iniciacao', title: 'Python: Iniciacao', issueDate: '2024-03-02', credentialId: 'IPIB-2024-00412', grade: 'Muito Bom (16/20)', hours: 16, teacher: 'Prof. Joaquim Lemos', status: 'valido' },
  { id: 'cert-3', courseId: 'logica-programacao', title: 'Logica de Programacao', issueDate: '2023-12-15', credentialId: 'IPIB-2023-01190', grade: 'Excelente (19/20)', hours: 20, teacher: 'Eng. Paulo Mussunda', status: 'valido' },
];

// ---------- Landing page content ----------
export const testimonials = [
  { id: 't1', name: 'Carlos Mateus', role: 'Estudante, Eng. Informatica', avatar: personAvatar('african male student'), rating: 5, quote: 'O IPIB Code mudou a forma como estudo programacao. As aulas interativas e os desafios fizeram-me evoluir muito mais rapido.' },
  { id: 't2', name: 'Joana Ferraz', role: 'Estudante, Informatica de Gestao', avatar: personAvatar('african female student with braids'), rating: 5, quote: 'Consigo ver o meu progresso real em cada curso. Sinto que tenho um professor particular sempre disponivel.' },
  { id: 't3', name: 'Eng. Nelson Sapalo', role: 'Docente, IPIB', avatar: personAvatar('african male engineer'), rating: 5, quote: 'Uma plataforma pensada para o nosso contexto. Acompanho o desempenho dos alunos em tempo real.' },
  { id: 't4', name: 'Ruth Chilombo', role: 'Estudante, Informatica de Gestao', avatar: personAvatar('african woman professional'), rating: 5, quote: 'Os certificados valorizam-me no mercado de trabalho. Ja recebi propostas depois de concluir dois cursos.' },
];

export const platformStats = [
  { id: 's1', label: 'Estudantes ativos', value: 4820, suffix: '+' },
  { id: 's2', label: 'Cursos disponiveis', value: 32, suffix: '' },
  { id: 's3', label: 'Exercicios practicos', value: 1240, suffix: '+' },
  { id: 's4', label: 'Taxa de conclusao', value: 94, suffix: '%' },
];

// ---------- Dashboard chart data ----------
export const weeklyActivity = [
  { label: 'Seg', value: 65 },
  { label: 'Ter', value: 40 },
  { label: 'Qua', value: 85 },
  { label: 'Qui', value: 55 },
  { label: 'Sex', value: 95 },
  { label: 'Sab', value: 70 },
  { label: 'Dom', value: 30 },
];

export const monthlyProgress = [
  { label: 'Jan', value: 12 },
  { label: 'Fev', value: 24 },
  { label: 'Mar', value: 38 },
  { label: 'Abr', value: 52 },
  { label: 'Mai', value: 68 },
  { label: 'Jun', value: 81 },
];

export const skillRadar = [
  { label: 'Algoritmos', value: 70 },
  { label: 'Frontend', value: 88 },
  { label: 'Backend', value: 58 },
  { label: 'Dados', value: 64 },
  { label: 'Boas praticas', value: 76 },
];

// ---------- Activity feed ----------
export const activityFeed = [
  { id: 'f1', type: 'lesson', title: 'Concluiu a aula "Operador ternario"', course: 'JavaScript Fundamentos', date: '2024-06-24', xp: 40 },
  { id: 'f2', type: 'challenge', title: 'Resolveu o desafio "Soma de Array"', course: 'Desafios', date: '2024-06-23', xp: 40 },
  { id: 'f3', type: 'course', title: 'Concluiu o curso "HTML & CSS Moderno"', course: 'Web', date: '2024-05-18', xp: 300 },
  { id: 'f4', type: 'achievement', title: 'Desbloqueou a conquista "TOP 3"', course: 'Ranking', date: '2024-05-19', xp: 0 },
  { id: 'f5', type: 'lesson', title: 'Concluiu a aula "Variaveis e tipos de dados"', course: 'JavaScript Fundamentos', date: '2024-04-28', xp: 40 },
];

// ---------- Notifications ----------
export const notifications = [
  { id: 'n1', title: 'Novo desafio disponivel', description: 'Algoritmos: Maior Subarray', date: '2024-06-25', read: false, type: 'info' },
  { id: 'n2', title: 'Certificado emitido', description: 'HTML & CSS Moderno', date: '2024-05-18', read: true, type: 'success' },
  { id: 'n3', title: 'Subiste de nivel!', description: 'Alcancaste o nivel 12', date: '2024-05-10', read: true, type: 'success' },
];

// ---------- Messages (inbox) ----------
export const messages = [
  { id: 'msg1', from: 'Eng. Paulo Mussunda', avatar: personAvatar('african male engineering teacher with glasses'), preview: 'Parabens pelo progresso no modulo 2!', date: '2024-06-24', unread: true },
  { id: 'msg2', from: 'Secretaria Academica', avatar: personAvatar('african woman administrator'), preview: 'O teu certificado esta disponivel para download.', date: '2024-05-19', unread: false },
  { id: 'msg3', from: 'Prof. Maria Cassule', avatar: personAvatar('african female teacher'), preview: 'Revisei o teu projeto final de CSS. Excelente trabalho!', date: '2024-05-12', unread: false },
];

// ---------- Code editor sample workspace ----------
export const editorFiles = [
  {
    id: 'index.html',
    language: 'html',
    code: `<!DOCTYPE html>\n<html lang="pt">\n  <head>\n    <meta charset="UTF-8" />\n    <title>IPIB Code</title>\n  </head>\n  <body>\n    <h1>Ola, IPIB!</h1>\n    <button id="btn">Clica-me</button>\n  </body>\n</html>`,
  },
  {
    id: 'styles.css',
    language: 'css',
    code: `body {\n  font-family: Inter, sans-serif;\n  background: #f8fafc;\n  color: #0f172a;\n  padding: 2rem;\n}\n\nh1 {\n  color: #022b9c;\n}`,
  },
  {
    id: 'script.js',
    language: 'javascript',
    code: `const btn = document.getElementById('btn');\n\nbtn.addEventListener('click', () => {\n  alert('Bem-vindo ao IPIB Code!');\n});`,
  },
];

export const docSections = [
  { id: 'd1', title: 'Guia rapido', content: 'Usa o painel do editor para escrever, executar e submeter o teu codigo de forma segura.' },
  { id: 'd2', title: 'Atalhos', content: 'Ctrl + Enter executa o codigo. Ctrl + S guarda o exercicio no teu percurso.' },
  { id: 'd3', title: 'Boas praticas', content: 'Indenta sempre o teu codigo e usa nomes de variaveis descritivos.' },
];

export const formatTwoDays = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return formatDate(d);
};

export default {
  currentUser,
  courses,
  challenges,
  ranking,
  certificates,
  testimonials,
  platformStats,
  weeklyActivity,
  monthlyProgress,
  lessonContents,
};
