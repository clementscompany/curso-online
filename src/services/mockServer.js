import {
  currentUser,
  courses,
  challenges,
  ranking,
  certificates,
  notifications,
  messages,
  weeklyActivity,
  monthlyProgress,
  skillRadar,
  activityFeed,
  testimonials,
  platformStats,
  editorFiles,
  docSections,
  lessonContents,
} from './mockData';

/**
 * In-memory implementation of the IPIB Code REST contract.
 * The axios instance talks to this handler while no real backend is configured,
 * so every screen works end-to-end during the evaluation of the TFC.
 */

const ok = (data) => ({ data });
const fail = (status, message) => ({ error: { status, message } });

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const paginate = (list, params = {}) => {
  const { page = 0, limit = list.length } = params;
  const start = page * limit;
  return list.slice(start, start + limit);
};

const buildCourseDetail = (course) => ({
  ...course,
  lessonsTotal: course.modules.reduce((sum, m) => sum + m.lessons.length, 0),
  resources: course.resources,
});

const handlers = [
  // ---------- Auth ----------
  {
    method: 'post',
    path: '/auth/login',
    handler: ({ body }) => {
      const { email, password } = body ?? {};
      if (!email || !password) return fail(422, 'Preenche o email e a palavra-passe.');
      if (String(password).length < 4) return fail(401, 'Credenciais invalidas. Verifica a palavra-passe.');
      return ok({ token: `ipib.${Date.now()}`, user: { ...currentUser, email } });
    },
  },
  {
    method: 'post',
    path: '/auth/register',
    handler: ({ body }) => {
      const { name, email, studentNumber, password } = body ?? {};
      if (!email || !String(email).includes('@')) return fail(422, 'Email invalido.');
      if (!password || String(password).length < 6)
        return fail(422, 'A palavra-passe deve ter pelo menos 6 caracteres.');
      return ok({
        token: `ipib.${Date.now()}`,
        user: {
          ...currentUser,
          name: name || currentUser.name,
          firstName: (name || currentUser.name).split(' ')[0],
          email,
          studentNumber: studentNumber || currentUser.studentNumber,
        },
      });
    },
  },
  { method: 'get', path: '/auth/me', handler: () => ok({ user: currentUser }) },
  { method: 'post', path: '/auth/logout', handler: () => ok({ success: true }) },

  // ---------- Courses ----------
  {
    method: 'get',
    path: '/courses',
    handler: ({ params }) => {
      let list = [...courses];
      const { search, category, difficulty } = params ?? {};
      if (search) {
        const q = String(search).toLowerCase();
        list = list.filter(
          (c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
        );
      }
      if (category && category !== 'Todas') list = list.filter((c) => c.category === category);
      if (difficulty && difficulty !== 'Todas') list = list.filter((c) => c.difficulty === difficulty);
      return ok({ items: paginate(list, params), total: list.length });
    },
  },
  {
    method: 'get',
    path: '/courses/:id',
    handler: ({ params: { id } }) => {
      const course = courses.find((c) => c.id === id);
      return course ? ok(buildCourseDetail(course)) : fail(404, 'Curso nao encontrado.');
    },
  },
  {
    method: 'get',
    path: '/courses/:courseId/lessons/:lessonId',
    handler: ({ routeParams: { courseId, lessonId } }) => {
      const course = courses.find((c) => c.id === courseId);
      if (!course) return fail(404, 'Curso nao encontrado.');
      const flat = course.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, module: m.title })));
      const index = flat.findIndex((l) => l.id === lessonId);
      const lesson = flat[index] ?? flat[0];
      const detail = lessonContents[`${courseId}:${lesson.id}`] ?? lessonContents['default-1'];
      return ok({
        ...detail,
        id: lesson.id,
        title: lesson.title,
        module: lesson.module,
        duration: lesson.duration,
        courseId,
        courseTitle: course.title,
        nextLesson: flat[index + 1] ?? null,
        prevLesson: flat[index - 1] ?? null,
        position: { index: index + 1, total: flat.length },
      });
    },
  },
  { method: 'post', path: '/courses/:id/enroll', handler: () => ok({ enrolled: true, progress: 0 }) },
  {
    method: 'post',
    path: '/courses/:id/progress',
    handler: ({ courseId, body }) => ok({ ok: true, courseId, progress: body?.progress ?? 0 }),
  },

  // ---------- Challenges ----------
  {
    method: 'get',
    path: '/challenges',
    handler: ({ params }) => {
      let list = [...challenges];
      const { difficulty, category, search } = params ?? {};
      if (difficulty && difficulty !== 'Todas') list = list.filter((c) => c.difficulty === difficulty);
      if (category && category !== 'Todas') list = list.filter((c) => c.category === category);
      if (search) {
        const q = String(search).toLowerCase();
        list = list.filter((c) => c.title.toLowerCase().includes(q));
      }
      return ok({ items: list, total: list.length });
    },
  },
  {
    method: 'get',
    path: '/challenges/:id',
    handler: ({ params: { id } }) => {
      const challenge = challenges.find((c) => c.id === id);
      return challenge ? ok(challenge) : fail(404, 'Desafio nao encontrado.');
    },
  },
  {
    method: 'post',
    path: '/challenges/:id/submit',
    handler: ({ params: { id }, body }) => {
      const challenge = challenges.find((c) => c.id === id);
      if (!challenge) return fail(404, 'Desafio nao encontrado.');
      const code = body?.code ?? '';
      const passed = code.trim().length > 20;
      return ok({
        passed,
        xp: passed ? challenge.xp : 0,
        message: passed
          ? 'Todos os testes passaram! Excelente trabalho.'
          : 'Ainda nao esta correto. Revê a tua solucao e tenta novamente.',
        tests: [
          { name: 'Teste de exemplo', passed: true },
          { name: 'Caso limite', passed },
          { name: 'Desempenho', passed },
        ],
      });
    },
  },

  // ---------- Ranking / certificates ----------
  { method: 'get', path: '/ranking', handler: ({ params }) => ok({ items: ranking, total: ranking.length, me: currentUser.id }) },
  { method: 'get', path: '/certificates', handler: () => ok({ items: certificates }) },
  { method: 'get', path: '/certificates/:id', handler: ({ params: { id } }) => {
      const cert = certificates.find((c) => c.id === id);
      return cert ? ok(cert) : fail(404, 'Certificado nao encontrado.');
    } },

  // ---------- Dashboard ----------
  {
    method: 'get',
    path: '/dashboard',
    handler: () =>
      ok({
        user: currentUser,
        cards: {
          progress: Math.round(courses.reduce((s, c) => s + c.progress, 0) / courses.length),
          xp: currentUser.xp,
          completedCourses: currentUser.completedCourses,
          studyHours: currentUser.studyHours,
          achievements: currentUser.achievements.length,
        },
        inProgress: courses.filter((c) => c.enrolled && c.progress < 100).slice(0, 3),
        weeklyActivity,
        monthlyProgress,
        skills: skillRadar,
        activity: activityFeed,
      }),
  },
  { method: 'get', path: '/notifications', handler: () => ok({ items: notifications }) },
  { method: 'get', path: '/messages', handler: () => ok({ items: messages }) },
  { method: 'get', path: '/editor/workspace', handler: () => ok({ files: editorFiles, docs: docSections }) },
  { method: 'get', path: '/landing', handler: () => ok({ featured: courses.slice(0, 3), stats: platformStats, testimonials }) },
  { method: 'get', path: '/health', handler: () => ok({ status: 'ok' }) },
  { method: 'get', path: '/profile/:id', handler: ({ params: { id } }) => {
      if (id === currentUser.id) return ok({ user: currentUser, activity: activityFeed, certificates });
      const student = ranking.find((r) => r.id === id);
      return student ? ok({ user: { ...currentUser, ...student }, activity: activityFeed, certificates: [] }) : fail(404, 'Estudante nao encontrado.');
    } },
];

const matchRoute = (method, url) => {
  const [pathname] = String(url).split('?');
  const clean = pathname.replace(/\/+$/, '') || '/';
  const segments = clean.split('/').filter(Boolean);

  for (const route of handlers) {
    if (route.method !== method) continue;
    const routeSegments = route.path.split('/').filter(Boolean);
    if (routeSegments.length !== segments.length) continue;

    const routeParams = {};
    const matched = routeSegments.every((segment, i) => {
      if (segment.startsWith(':')) {
        routeParams[segment.slice(1)] = decodeURIComponent(segments[i]);
        return true;
      }
      return segment === segments[i];
    });

    if (matched) return { route, routeParams };
  }
  return null;
};

export async function handleRequest({ method = 'get', url = '/', params, body }) {
  await delay(280 + Math.random() * 320);
  const match = matchRoute(method.toLowerCase(), url);
  if (!match) return fail(404, `Endpoint nao encontrado: ${method.toUpperCase()} ${url}`);
  try {
    return match.route.handler({ params, body, routeParams: match.routeParams });
  } catch (error) {
    return fail(500, error?.message ?? 'Erro interno do servidor.');
  }
}

export default handleRequest;
