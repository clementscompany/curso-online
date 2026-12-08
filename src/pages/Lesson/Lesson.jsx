import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Copy,
  Lightbulb,
  MessageSquare,
  Pause,
  Play,
  PlayCircle,
  RotateCcw,
  Send,
  Terminal,
} from 'lucide-react';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import Card from '@/components/Card';
import EmptyState from '@/components/EmptyState';
import ProgressBar from '@/components/ProgressBar';
import Skeleton from '@/components/Skeleton';
import { courseService } from '@/services/courseService';
import { useAsync } from '@/hooks/useAsync';
import { useCourses } from '@/context/CoursesContext';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/utils/constants';
import { cx } from '@/utils/cx';
import styles from './Lesson.module.scss';

const TYPE_META = {
  video: { label: 'Videoaula', variant: 'primary' },
  article: { label: 'Artigo', variant: 'purple' },
  exercise: { label: 'Exercicio', variant: 'warning' },
  project: { label: 'Projeto', variant: 'success' },
};

const OUTPUT_LINES = [
  { text: 'a carregar o ambiente de execucao...', tone: 'muted' },
  { text: 'a interpretar o script...', tone: 'muted' },
  { text: 'soma = 55', tone: 'success' },
  { text: 'a execucao terminou com sucesso (0.04s)', tone: 'muted' },
];

const AI_SUGGESTIONS = [
  'Explica-me este conceito de forma simples',
  'Mostra-me outro exemplo de codigo',
  'Porque o meu codigo falha?',
];

const stamp = () => new Date().toLocaleTimeString('pt-PT', { hour12: false });

const CodeBlock = ({ language, code, className }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <div className={cx(styles.codeBlock, className)}>
      <div className={styles.codeHead}>
        <span className={styles.codeLang}>{language}</span>
        <button type="button" className={styles.copyBtn} onClick={handleCopy} aria-label="Copiar codigo">
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <pre className={styles.codeBody}>
        <code>{code}</code>
      </pre>
    </div>
  );
};

const Lesson = () => {
  const { courseId, lessonId } = useParams();

  const { data: lesson, loading: lessonLoading, error: lessonError } = useAsync(
    () => courseService.getLesson(courseId, lessonId),
    { deps: [courseId, lessonId] },
  );
  const { data: course, loading: courseLoading } = useAsync(() => courseService.getById(courseId), {
    deps: [courseId],
  });

  const { updateProgress } = useCourses();
  const { addXp } = useAuth();

  const [playing, setPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [code, setCode] = useState('');
  const [consoleLines, setConsoleLines] = useState([]);
  const [running, setRunning] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [thinking, setThinking] = useState(false);

  const runTimer = useRef(null);
  const replyTimer = useRef(null);
  const idRef = useRef(0);
  const nextId = () => {
    idRef.current += 1;
    return idRef.current;
  };

  const flatLessons = useMemo(
    () => (course?.modules ?? []).flatMap((module) => module.lessons.map((item) => ({ ...item, moduleTitle: module.title }))),
    [course],
  );
  const currentIndex = useMemo(() => flatLessons.findIndex((item) => item.id === lessonId), [flatLessons, lessonId]);
  const currentMeta = currentIndex >= 0 ? flatLessons[currentIndex] : null;
  const completedCount = flatLessons.filter((item) => item.completed).length;
  const totalLessons = flatLessons.length || course?.lessonsCount || 0;
  const lessonType = currentMeta?.type ?? 'video';
  const typeMeta = TYPE_META[lessonType] ?? TYPE_META.video;

  useEffect(() => {
    if (!lesson) return;
    setCode(lesson.starterCode ?? '');
    setConsoleLines([]);
  }, [lesson]);

  useEffect(() => {
    if (!lesson) return;
    setMessages([
      {
        id: nextId(),
        role: 'assistant',
        text: `Ola! Sou o assistente do IPIB Code. Posso ajudar-te com "${lesson.title}". Escolhe uma sugestao ou escreve a tua duvida.`,
      },
    ]);
    setDraft('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => setVideoProgress((value) => Math.min(100, value + 2)), 320);
    return () => clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (videoProgress >= 100 && playing) setPlaying(false);
  }, [videoProgress, playing]);

  useEffect(
    () => () => {
      if (runTimer.current) clearTimeout(runTimer.current);
      if (replyTimer.current) clearTimeout(replyTimer.current);
    },
    [],
  );

  const togglePlay = () => {
    if (!playing && videoProgress >= 100) setVideoProgress(0);
    setPlaying((value) => !value);
  };

  const handleRun = () => {
    if (running) return;
    setRunning(true);
    setConsoleLines([{ id: nextId(), time: stamp(), text: '> a executar...', tone: 'accent' }]);
    runTimer.current = setTimeout(() => {
      setConsoleLines((previous) => [
        ...previous,
        ...OUTPUT_LINES.map((line) => ({ id: nextId(), time: stamp(), ...line })),
      ]);
      setRunning(false);
    }, 700);
  };

  const handleReset = () => {
    setCode(lesson?.starterCode ?? '');
    setConsoleLines([]);
  };

  const buildReply = (question) => {
    const value = question.toLowerCase();
    if (value.includes('simples') || value.includes('explica')) {
      return `Pensa em "${lesson.title}" como um conjunto de passos ordenados: segue o exemplo da aula e altera um valor de cada vez para perceber o efeito de cada linha.`;
    }
    if (value.includes('exemplo')) {
      return 'Aqui vai outra abordagem ao mesmo problema. O resultado e o mesmo, mas o codigo fica mais curto e mais facil de ler. Copia este trecho para o editor e executa para confirmar.';
    }
    return 'A maior parte dos erros vem de detalhes pequenos: parenteses que nao fecham, nomes de variaveis diferentes ou comparacoes com = em vez de ===. Percorre o codigo linha a linha e usa console.log para veres os valores.';
  };

  const pushMessage = (text, role) =>
    setMessages((previous) => [...previous, { id: nextId(), role, text }]);

  const askAssistant = (question) => {
    const trimmed = question.trim();
    if (!trimmed || thinking) return;
    pushMessage(trimmed, 'user');
    setDraft('');
    setThinking(true);
    replyTimer.current = setTimeout(() => {
      pushMessage(buildReply(trimmed), 'assistant');
      setThinking(false);
    }, 750);
  };

  const handleDraftSubmit = (event) => {
    event.preventDefault();
    askAssistant(draft);
  };

  const advanceProgress = (increment) => {
    if (!lesson) return;
    const total = totalLessons || lesson.position.total || 1;
    const nextProgress = Math.min(100, Math.round(((currentIndex + increment) / total) * 100));
    updateProgress(courseId, nextProgress);
    addXp(40);
  };

  const handleCompleteCourse = () => {
    updateProgress(courseId, 100);
    addXp(120);
  };

  const renderBlock = (block, index) => {
    switch (block.type) {
      case 'heading':
        return (
          <h3 key={index} className={styles.contentHeading}>
            {block.text}
          </h3>
        );
      case 'code':
        return <CodeBlock key={index} language={block.language} code={block.code} />;
      case 'tip':
        return (
          <div key={index} className={cx(styles.callout, styles.tip)}>
            <Lightbulb size={18} />
            <p>{block.text}</p>
          </div>
        );
      case 'callout':
        return (
          <div key={index} className={cx(styles.callout, styles.warning)}>
            <AlertTriangle size={18} />
            <p>{block.text}</p>
          </div>
        );
      case 'paragraph':
      default:
        return (
          <p key={index} className={styles.contentParagraph}>
            {block.text}
          </p>
        );
    }
  };

  if (lessonLoading || courseLoading) {
    return (
      <div className={styles.grid}>
        <div className={styles.main}>
          <Skeleton variant="rect" height={320} />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" count={4} />
          <Skeleton variant="rect" height={180} />
        </div>
        <div className={styles.aside}>
          <Skeleton variant="rect" height={140} />
          <Skeleton variant="card" height={280} />
        </div>
      </div>
    );
  }

  if (lessonError || !lesson) {
    return (
      <EmptyState
        icon={AlertTriangle}
        title="Nao foi possivel carregar a licao"
        description={lessonError || 'A licao que procuras nao esta disponivel.'}
        action={
          <Button variant="primary" to={ROUTES.courseDetails(courseId)}>
            Voltar ao curso
          </Button>
        }
      />
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        {/* ---------------- Main column ---------------- */}
        <motion.div
          className={styles.main}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <section className={styles.video} style={{ backgroundImage: `url(${lesson.video?.poster})` }}>
            <div className={styles.videoOverlay} />

            <button
              type="button"
              className={styles.playButton}
              onClick={togglePlay}
              aria-label={playing ? 'Pausar video' : 'Reproduzir video'}
            >
              {playing ? <Pause size={26} /> : <Play size={26} />}
            </button>

            <div className={styles.videoCaption}>
              <div>
                <span className={styles.videoTitle}>{lesson.video?.title}</span>
                <span className={styles.videoMeta}>
                  <Clock size={14} /> {lesson.video?.duration}
                </span>
              </div>
              <Badge variant="dark" size="sm">
                {playing ? 'A reproduzir' : 'Video-aula'}
              </Badge>
            </div>

            <div className={styles.videoTrack}>
              <span className={styles.videoFill} style={{ width: `${videoProgress}%` }} />
            </div>
          </section>

          <div className={styles.metaRow}>
            <nav className={styles.breadcrumb} aria-label="Navegacao da licao">
              <Link to={ROUTES.courseDetails(courseId)}>{lesson.courseTitle}</Link>
              <ChevronRight size={14} />
              <span>{lesson.module}</span>
            </nav>
            <div className={styles.metaBadges}>
              <Badge variant={typeMeta.variant} size="sm">
                {typeMeta.label}
              </Badge>
              <Badge variant="neutral" size="sm" icon={Clock}>
                {lesson.duration} min
              </Badge>
            </div>
          </div>

          <header className={styles.heading}>
            <h1 className={styles.title}>{lesson.title}</h1>
            <p className={styles.description}>{lesson.description}</p>
          </header>

          {lesson.objectives?.length > 0 && (
            <section className={styles.objectives}>
              <h2 className={styles.sectionTitle}>Objetivos da licao</h2>
              <ul className={styles.objectiveList}>
                {lesson.objectives.map((objective) => (
                  <li key={objective}>
                    <CheckCircle2 size={18} />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={styles.content}>{lesson.content?.map(renderBlock)}</section>

          {lesson.codeExample && (
            <section className={styles.example}>
              <h2 className={styles.sectionTitle}>Exemplo de codigo</h2>
              <CodeBlock language={lesson.codeExample.language} code={lesson.codeExample.code} />
              <p className={styles.exampleText}>{lesson.codeExample.explanation}</p>
            </section>
          )}

          <section className={styles.playground}>
            <div className={styles.playgroundHead}>
              <h2 className={styles.sectionTitle}>Pratica no editor</h2>
              <div className={styles.toolbar}>
                <Badge variant="dark" size="sm">
                  {lesson.codeExample?.language ?? 'javascript'}
                </Badge>
                <Button variant="success" size="sm" icon={Play} onClick={handleRun} loading={running}>
                  Executar codigo
                </Button>
                <Button variant="ghost" size="sm" icon={RotateCcw} onClick={handleReset}>
                  Reiniciar
                </Button>
              </div>
            </div>

            <textarea
              className={styles.editor}
              value={code}
              onChange={(event) => setCode(event.target.value)}
              spellCheck={false}
              aria-label="Editor de codigo da licao"
            />

            <div className={styles.console}>
              <div className={styles.consoleHead}>
                <span>
                  <Terminal size={14} /> Consola
                </span>
                <button
                  type="button"
                  className={styles.consoleClear}
                  onClick={() => setConsoleLines([])}
                  aria-label="Limpar consola"
                >
                  Limpar
                </button>
              </div>
              <div className={styles.consoleBody}>
                {consoleLines.length === 0 ? (
                  <span className={styles.consoleEmpty}>
                    Executa o teu codigo para veres o resultado aqui.
                  </span>
                ) : (
                  consoleLines.map((line) => (
                    <div key={line.id} className={cx(styles.consoleLine, styles[line.tone])}>
                      <span className={styles.consoleTime}>{line.time}</span>
                      <span>{line.text}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        </motion.div>

        {/* ---------------- Aside column ---------------- */}
        <motion.aside
          className={styles.aside}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card padding="md" className={styles.asideCard}>
            <h3 className={styles.asideTitle}>Progresso do curso</h3>
            <ProgressBar
              value={course?.progress ?? 0}
              showValue
              label={course?.title}
              variant={(course?.progress ?? 0) >= 100 ? 'success' : 'primary'}
            />
            <p className={styles.asideHint}>
              {completedCount} de {totalLessons} licoes concluidas
            </p>
          </Card>

          <Card padding="md" className={styles.asideCard}>
            <h3 className={styles.asideTitle}>Conteudo do curso</h3>
            <div className={styles.tree}>
              {(course?.modules ?? []).map((module) => (
                <div key={module.id} className={styles.treeModule}>
                  <span className={styles.treeModuleTitle}>{module.title}</span>
                  <ul className={styles.treeList}>
                    {module.lessons.map((item) => {
                      const isCurrent = item.id === lessonId;
                      const Icon = item.completed ? CheckCircle2 : isCurrent ? PlayCircle : Circle;
                      return (
                        <li key={item.id}>
                          <Link
                            to={ROUTES.lesson(courseId, item.id)}
                            className={cx(
                              styles.treeItem,
                              isCurrent && styles.treeItemActive,
                              item.completed && styles.treeItemDone,
                            )}
                          >
                            <Icon size={16} />
                            <span className={styles.treeItemText}>{item.title}</span>
                            <span className={styles.treeItemTime}>{item.duration} min</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="md" className={styles.asideCard}>
            <div className={styles.aiHead}>
              <span className={styles.aiIcon}>
                <Bot size={18} />
              </span>
              <div>
                <h3 className={styles.asideTitle}>Assistente IA</h3>
                <p className={styles.aiSubtitle}>Duvidas sobre a licao? Pergunta aqui.</p>
              </div>
            </div>

            <div className={styles.aiMessages}>
              <AnimatePresence initial={false}>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    className={cx(styles.bubble, styles[message.role])}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {message.text}
                  </motion.div>
                ))}
                {thinking && (
                  <motion.div
                    className={cx(styles.bubble, styles.assistant, styles.typing)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <i />
                    <i />
                    <i />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className={styles.aiSuggestions}>
              {AI_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className={styles.aiChip}
                  onClick={() => askAssistant(suggestion)}
                >
                  <MessageSquare size={13} />
                  {suggestion}
                </button>
              ))}
            </div>

            <form className={styles.aiForm} onSubmit={handleDraftSubmit}>
              <input
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Escreve a tua pergunta..."
                aria-label="Pergunta ao assistente"
              />
              <button type="submit" className={styles.aiSend} aria-label="Enviar pergunta">
                <Send size={16} />
              </button>
            </form>
          </Card>

          <div className={styles.navBar}>
            {lesson.prevLesson ? (
              <Button
                variant="ghost"
                icon={ChevronLeft}
                to={ROUTES.lesson(courseId, lesson.prevLesson.id)}
                className={styles.navButton}
              >
                Licao anterior
              </Button>
            ) : (
              <Button variant="ghost" icon={ChevronLeft} disabled className={styles.navButton}>
                Licao anterior
              </Button>
            )}

            {lesson.nextLesson ? (
              <Button
                variant="primary"
                icon={ChevronRight}
                iconRight
                to={ROUTES.lesson(courseId, lesson.nextLesson.id)}
                onClick={() => advanceProgress(1)}
                className={styles.navButton}
              >
                Proxima licao
              </Button>
            ) : (
              <Button
                variant="success"
                icon={CheckCircle2}
                onClick={handleCompleteCourse}
                className={styles.navButton}
              >
                Concluir curso
              </Button>
            )}
          </div>
        </motion.aside>
      </div>
    </div>
  );
};

export default Lesson;
