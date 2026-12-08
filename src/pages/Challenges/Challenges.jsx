import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  Play,
  Puzzle,
  Search,
  Target,
  Users,
  XCircle,
  Zap,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import { challengeService } from '@/services/challengeService';
import { useAsync } from '@/hooks/useAsync';
import { useDebounce } from '@/hooks/useDebounce';
import { useAuth } from '@/context/AuthContext';
import { ROUTES, DIFFICULTIES, CHALLENGE_CATEGORIES, DIFFICULTY_VARIANT } from '@/utils/constants';
import { formatCompact, formatNumber } from '@/utils/formatters';
import { cx } from '@/utils/cx';
import styles from './Challenges.module.scss';

const Challenges = () => {
  const navigate = useNavigate();
  const { addXp } = useAuth();

  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('Todas');
  const [category, setCategory] = useState('Todas');
  const debouncedSearch = useDebounce(search, 300);

  const [activeChallenge, setActiveChallenge] = useState(null);
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [solvedIds, setSolvedIds] = useState(() => new Set());

  const { data, loading, error } = useAsync(
    () => challengeService.list({ search: debouncedSearch, difficulty, category }),
    { initialData: { items: [], total: 0 }, deps: [debouncedSearch, difficulty, category] },
  );
  const { data: allData } = useAsync(() => challengeService.list({}), {
    initialData: { items: [], total: 0 },
  });

  const isSolved = (challenge) => Boolean(challenge.completed) || solvedIds.has(challenge.id);

  const summary = useMemo(() => {
    const all = allData?.items ?? [];
    const solved = all.filter((item) => item.completed || solvedIds.has(item.id)).length;
    const pendingXp = all
      .filter((item) => !item.completed && !solvedIds.has(item.id))
      .reduce((sum, item) => sum + item.xp, 0);
    const total = all.length;
    return {
      solved,
      pendingXp,
      total,
      rate: total ? Math.round((solved / total) * 100) : 0,
    };
  }, [allData, solvedIds]);

  const items = data?.items ?? [];

  const openChallenge = (challenge) => {
    setActiveChallenge(challenge);
    setCode(challenge.starterCode ?? '');
    setResult(null);
  };

  const closeModal = () => {
    if (submitting) return;
    setActiveChallenge(null);
    setResult(null);
  };

  const openInEditor = (challenge) => {
    navigate(ROUTES.editor, { state: { challenge } });
  };

  const handleSubmit = async () => {
    if (!activeChallenge || submitting) return;
    setSubmitting(true);
    try {
      const response = await challengeService.submit(activeChallenge.id, code);
      setResult(response);
      if (response.passed) {
        setSolvedIds((previous) => new Set(previous).add(activeChallenge.id));
        if (response.xp) addXp(response.xp);
      }
    } catch (err) {
      setResult({ passed: false, xp: 0, message: err.message, tests: [] });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Pratica"
        title="Desafios de codigo"
        subtitle="Resolve problemas reais de programacao, executa testes automaticos e ganha XP para subir no ranking do IPIB Code."
      />

      <div className={styles.stats}>
        <StatCard label="Desafios resolvidos" value={summary.solved} icon={CheckCircle2} variant="success" delay={0} />
        <StatCard label="XP disponivel" value={formatNumber(summary.pendingXp)} icon={Zap} variant="warning" delay={0.05} />
        <StatCard label="Taxa de conclusao" value={summary.rate} suffix="%" icon={Target} variant="purple" delay={0.1} />
        <StatCard label="Total de desafios" value={summary.total} icon={Puzzle} variant="primary" delay={0.15} />
      </div>

      <Card padding="md" className={styles.filters}>
        <label className={styles.search}>
          <Search size={17} />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Procurar por titulo do desafio..."
            aria-label="Procurar desafios"
          />
        </label>

        <div className={styles.selectGroup}>
          <label className={styles.select}>
            <span>Dificuldade</span>
            <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
              <option value="Todas">Todas</option>
              {DIFFICULTIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.select}>
            <span>Categoria</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="Todas">Todas</option>
              {CHALLENGE_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Card>

      {loading ? (
        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} variant="card" height={230} />
          ))}
        </div>
      ) : error ? (
        <EmptyState icon={Puzzle} title="Nao foi possivel carregar os desafios" description={error} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Puzzle}
          title="Nenhum desafio encontrado"
          description="Tenta ajustar a procura ou os filtros de dificuldade e categoria."
        />
      ) : (
        <div className={styles.grid}>
          {items.map((challenge, index) => {
            const solved = isSolved(challenge);
            return (
              <motion.article
                key={challenge.id}
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.32), ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.cardTop}>
                  <Badge variant={DIFFICULTY_VARIANT[challenge.difficulty] ?? 'neutral'} size="sm">
                    {challenge.difficulty}
                  </Badge>
                  <span className={styles.category}>{challenge.category}</span>
                </div>

                <h3 className={styles.cardTitle}>{challenge.title}</h3>
                <p className={styles.cardText}>{challenge.description}</p>

                <div className={styles.cardMeta}>
                  <span>
                    <Zap size={14} /> {challenge.xp} XP
                  </span>
                  <span>
                    <Clock size={14} /> {challenge.estimatedTime} min
                  </span>
                  <span>
                    <Users size={14} /> {formatCompact(challenge.solves)}
                  </span>
                </div>

                {solved && (
                  <Badge variant="success" size="sm" icon={CheckCircle2} className={styles.solvedBadge}>
                    Resolvido
                  </Badge>
                )}

                <div className={styles.cardActions}>
                  <Button variant="primary" size="sm" icon={Code2} onClick={() => openChallenge(challenge)}>
                    Resolver
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={ExternalLink}
                    onClick={() => openInEditor(challenge)}
                  >
                    Abrir no editor
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={Boolean(activeChallenge)}
        onClose={closeModal}
        title={activeChallenge?.title}
        description={activeChallenge?.description}
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={closeModal} disabled={submitting}>
              Fechar
            </Button>
            <Button variant="primary" icon={Play} onClick={handleSubmit} loading={submitting}>
              Executar testes
            </Button>
          </>
        }
      >
        {activeChallenge && (
          <div className={styles.modalBody}>
            <div className={styles.modalMeta}>
              <span>
                <Zap size={14} /> {activeChallenge.xp} XP
              </span>
              <Badge variant={DIFFICULTY_VARIANT[activeChallenge.difficulty] ?? 'neutral'} size="sm">
                {activeChallenge.difficulty}
              </Badge>
              <span>
                <Clock size={14} /> {activeChallenge.estimatedTime} min
              </span>
              <span className={styles.modalCategory}>{activeChallenge.category}</span>
            </div>

            <textarea
              className={styles.modalEditor}
              value={code}
              onChange={(event) => setCode(event.target.value)}
              spellCheck={false}
              aria-label="Editor de solucao do desafio"
            />

            {result && (
              <div className={cx(styles.result, result.passed ? styles.resultOk : styles.resultFail)}>
                <div className={styles.resultHead}>
                  {result.passed ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                  <strong>{result.passed ? 'Desafio resolvido!' : 'Ainda nao esta correto'}</strong>
                  {result.passed && result.xp > 0 && (
                    <Badge variant="success" size="sm" icon={Zap} className={styles.resultXp}>
                      +{result.xp} XP
                    </Badge>
                  )}
                </div>
                <p className={styles.resultText}>{result.message}</p>

                {result.tests?.length > 0 && (
                  <ul className={styles.tests}>
                    {result.tests.map((test, index) => (
                      <li
                        key={`${test.name}-${index}`}
                        className={cx(test.passed ? styles.testOk : styles.testFail)}
                      >
                        {test.passed ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                        <span>{test.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Challenges;
