import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle,
  ChevronDown,
  Clock,
  Download,
  FileArchive,
  FileQuestion,
  FileText,
  FolderCode,
  Link2,
  Lock,
  PenSquare,
  PlayCircle,
  Star,
  Users,
} from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import Avatar from '@/components/Avatar';
import PageHeader from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';
import Skeleton from '@/components/Skeleton';
import ProgressBar from '@/components/ProgressBar';
import courseService from '@/services/courseService';
import { useCourses } from '@/context/CoursesContext';
import { useAsync } from '@/hooks/useAsync';
import { ROUTES, DIFFICULTY_VARIANT, MOTION } from '@/utils/constants';
import { formatDate, formatNumber } from '@/utils/formatters';
import { cx } from '@/utils/cx';
import styles from './CourseDetails.module.scss';

const TABS = [
  { id: 'descricao', label: 'Descricao' },
  { id: 'modulos', label: 'Modulos' },
  { id: 'recursos', label: 'Recursos' },
  { id: 'avaliacoes', label: 'Avaliacoes' },
];

const LESSON_ICONS = {
  video: PlayCircle,
  article: FileText,
  exercise: PenSquare,
  project: FolderCode,
};

const RESOURCE_ICONS = {
  pdf: FileText,
  zip: FileArchive,
  link: Link2,
};

const CourseDetails = () => {
  const { courseId } = useParams();
  const { enroll } = useCourses();

  const { data: course, loading, error } = useAsync(() => courseService.getById(courseId), {
    deps: [courseId],
    initialData: null,
  });

  const [activeTab, setActiveTab] = useState('descricao');
  const [expanded, setExpanded] = useState({});
  const [enrolling, setEnrolling] = useState(false);
  const [enrollError, setEnrollError] = useState(null);
  const [justEnrolled, setJustEnrolled] = useState(false);
  const [downloads, setDownloads] = useState({});

  useEffect(() => {
    if (course?.modules?.length) {
      setExpanded({ [course.modules[0].id]: true });
    }
  }, [course]);

  useEffect(() => {
    setActiveTab('descricao');
    setJustEnrolled(false);
    setEnrollError(null);
    setDownloads({});
  }, [courseId]);

  if (loading) {
    return (
      <div className={styles.page}>
        <Skeleton variant="rect" height={320} className={styles.heroSkeleton} />
        <div className={styles.layout}>
          <div className={styles.main}>
            <Skeleton variant="rect" height={360} />
          </div>
          <aside className={styles.aside}>
            <Skeleton variant="rect" height={280} />
          </aside>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className={styles.page}>
        <PageHeader
          eyebrow="Curso"
          title="Curso nao encontrado"
          subtitle="O curso que procuras nao esta disponivel ou foi removido do catalogo."
        />
        <EmptyState
          icon={FileQuestion}
          title="Nao encontramos este curso"
          description="Verifica o endereco ou regressa ao catalogo para escolher outro curso."
          action={
            <Button to={ROUTES.courses} icon={ArrowLeft}>
              Voltar aos cursos
            </Button>
          }
        />
      </div>
    );
  }

  const isEnrolled = justEnrolled || course.enrolled;
  const allLessons = course.modules.flatMap((module) => module.lessons);
  const nextLesson = allLessons.find((lesson) => !lesson.completed) ?? allLessons[0];

  const learnItems = [
    ...course.tags.map((tag) => `Compreender os fundamentos de ${tag}`),
    `Aplicar ${course.title} em projetos praticos`,
    'Escrever codigo limpo e de facil manutencao',
    'Consolidar boas praticas com exercicios guiados',
  ];

  const toggleModule = (moduleId) =>
    setExpanded((previous) => ({ ...previous, [moduleId]: !previous[moduleId] }));

  const handleEnroll = async () => {
    setEnrolling(true);
    setEnrollError(null);
    try {
      await enroll(course.id);
      setJustEnrolled(true);
    } catch (err) {
      setEnrollError(err.message ?? 'Nao foi possivel concluir a inscricao.');
    } finally {
      setEnrolling(false);
    }
  };

  const handleDownload = (resourceId) => {
    setDownloads((previous) => ({ ...previous, [resourceId]: 'loading' }));
    window.setTimeout(() => {
      setDownloads((previous) => ({ ...previous, [resourceId]: 'done' }));
    }, 1200);
  };

  const renderTab = () => {
    if (activeTab === 'descricao') {
      return (
        <div className={styles.description}>
          <p>{course.description}</p>

          <div className={styles.learnBlock}>
            <h2 className={styles.blockTitle}>O que vais aprender</h2>
            <ul className={styles.learnList}>
              {learnItems.map((item) => (
                <li key={item}>
                  <CheckCircle size={16} /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    }

    if (activeTab === 'modulos') {
      return (
        <div className={styles.accordion}>
          {course.modules.map((module) => {
            const isOpen = Boolean(expanded[module.id]);
            const moduleDuration = module.lessons.reduce(
              (sum, lesson) => sum + lesson.duration,
              0,
            );

            return (
              <div key={module.id} className={styles.module}>
                <button
                  type="button"
                  className={styles.moduleHeader}
                  onClick={() => toggleModule(module.id)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.moduleTitle}>
                    <strong>{module.title}</strong>
                    <span>
                      {module.lessons.length} licoes . {moduleDuration} min
                    </span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={cx(styles.chevron, isOpen && styles.chevronOpen)}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className={styles.lessonList}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: MOTION.easeOut }}
                    >
                      {module.lessons.map((lesson) => {
                        const LessonIcon = LESSON_ICONS[lesson.type] ?? FileText;
                        return (
                          <Link
                            key={lesson.id}
                            to={ROUTES.lesson(courseId, lesson.id)}
                            className={styles.lesson}
                          >
                            <span className={styles.lessonIcon}>
                              <LessonIcon size={16} />
                            </span>
                            <span className={styles.lessonBody}>
                              <strong>{lesson.title}</strong>
                              <span>
                                {lesson.type} . {lesson.duration} min
                              </span>
                            </span>
                            {lesson.completed ? (
                              <CheckCircle size={18} className={styles.lessonDone} />
                            ) : !isEnrolled ? (
                              <Lock size={16} className={styles.lessonLock} />
                            ) : null}
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      );
    }

    if (activeTab === 'recursos') {
      return (
        <ul className={styles.resourceList}>
          {course.resources.map((resource) => {
            const ResourceIcon = RESOURCE_ICONS[resource.type] ?? FileText;
            const state = downloads[resource.id];

            return (
              <li key={resource.id} className={styles.resource}>
                <span className={styles.resourceIcon}>
                  <ResourceIcon size={18} />
                </span>
                <div className={styles.resourceBody}>
                  <strong>{resource.title}</strong>
                  <span>
                    {resource.type} . {resource.size}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  icon={state === 'done' ? CheckCircle : Download}
                  loading={state === 'loading'}
                  disabled={state === 'done'}
                  onClick={() => handleDownload(resource.id)}
                >
                  {state === 'done' ? 'Descarregado' : 'Descarregar'}
                </Button>
              </li>
            );
          })}
        </ul>
      );
    }

    return (
      <div className={styles.reviews}>
        <div className={styles.reviewsSummary}>
          <div className={styles.reviewsScore}>
            <strong>{course.rating}</strong>
            <span>{course.reviewsCount} avaliacoes</span>
          </div>
          <div>
            <div className={styles.stars} aria-label={`Avaliacao media ${course.rating} de 5`}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={18}
                  fill={index < Math.round(course.rating) ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            <p className={styles.reviewsHint}>Avaliacao media dos estudantes do IPIB Code.</p>
          </div>
        </div>

        <ul className={styles.reviewList}>
          {course.reviews.map((review) => (
            <li key={review.id} className={styles.review}>
              <div className={styles.reviewHead}>
                <Avatar src={review.avatar} name={review.name} size="sm" />
                <div className={styles.reviewMeta}>
                  <strong>{review.name}</strong>
                  <span>{formatDate(review.date)}</span>
                </div>
                <div className={styles.stars}>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={13}
                      fill={index < review.rating ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
              </div>
              <p className={styles.reviewComment}>{review.comment}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className={styles.page}>
      {/* ---------------- Hero ---------------- */}
      <header className={styles.hero}>
        <img src={course.image} alt={course.title} className={styles.heroImage} />
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <div className={styles.heroTags}>
            <Badge variant="dark" size="sm">
              {course.category}
            </Badge>
            <Badge variant={DIFFICULTY_VARIANT[course.difficulty] ?? 'neutral'} size="sm">
              {course.difficulty}
            </Badge>
            {isEnrolled && (
              <Badge variant="success" size="sm" icon={CheckCircle}>
                Inscrito
              </Badge>
            )}
          </div>

          <h1 className={styles.heroTitle}>{course.title}</h1>
          <p className={styles.heroSubtitle}>{course.subtitle}</p>

          <ul className={styles.heroMeta}>
            <li>
              <Star size={16} fill="currentColor" /> {course.rating} ({course.reviewsCount}{' '}
              avaliacoes)
            </li>
            <li>
              <Clock size={16} /> {course.duration} h
            </li>
            <li>
              <BookOpen size={16} /> {course.lessonsCount} licoes
            </li>
            <li>
              <Users size={16} /> {formatNumber(course.studentsCount)} estudantes
            </li>
          </ul>

          <div className={styles.heroActions}>
            {isEnrolled ? (
              <Button
                to={ROUTES.lesson(courseId, nextLesson.id)}
                icon={PlayCircle}
                variant="primary"
                size="lg"
              >
                Continuar curso
              </Button>
            ) : (
              <Button
                onClick={handleEnroll}
                loading={enrolling}
                icon={BookOpen}
                variant="primary"
                size="lg"
              >
                Inscrever-se no curso
              </Button>
            )}
          </div>

          {justEnrolled && (
            <p className={styles.heroFeedback}>
              <CheckCircle size={15} /> Inscricao concluida com sucesso. Bom estudo!
            </p>
          )}
          {enrollError && <p className={styles.heroError}>{enrollError}</p>}

          {isEnrolled && (
            <div className={styles.heroProgress}>
              <ProgressBar
                value={course.progress}
                label="Progresso do curso"
                showValue
                variant={course.progress >= 100 ? 'success' : 'primary'}
              />
            </div>
          )}
        </div>
      </header>

      {/* ---------------- Content ---------------- */}
      <div className={styles.layout}>
        <div className={styles.main}>
          <Card className={styles.tabsCard}>
            <div className={styles.tabs} role="tablist" aria-label="Detalhes do curso">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={cx(styles.tab, activeTab === tab.id && styles.tabActive)}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.span layoutId="courseTabIndicator" className={styles.indicator} />
                  )}
                </button>
              ))}
            </div>

            <div className={styles.panelWrap}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                >
                  {renderTab()}
                </motion.div>
              </AnimatePresence>
            </div>
          </Card>
        </div>

        <aside className={styles.aside}>
          <Card className={styles.asideCard}>
            <div className={styles.teacher}>
              <Avatar src={course.teacher.avatar} name={course.teacher.name} size="lg" />
              <div className={styles.teacherBody}>
                <span className={styles.asideLabel}>Formador</span>
                <strong>{course.teacher.name}</strong>
                <span>{course.teacher.role}</span>
              </div>
            </div>

            <div className={styles.asideBlock}>
              <span className={styles.asideLabel}>Temas abordados</span>
              <div className={styles.tagRow}>
                {course.tags.map((tag) => (
                  <Badge key={tag} variant="neutral" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className={styles.metaLine}>
              <Clock size={15} /> Atualizado em {formatDate(course.updatedAt)}
            </div>

            <Button to={ROUTES.courses} variant="ghost" icon={ArrowLeft}>
              Voltar aos cursos
            </Button>
          </Card>
        </aside>
      </div>
    </div>
  );
};

export default CourseDetails;
