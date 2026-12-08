import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, Search, Trophy, Users, Zap } from 'lucide-react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  Skeleton,
  StatCard,
} from '@/components';
import { useAsync } from '@/hooks/useAsync';
import { useAuth } from '@/context/AuthContext';
import { rankingService } from '@/services/dashboardService';
import { formatNumber } from '@/utils/formatters';
import { cx } from '@/utils/cx';
import styles from './Ranking.module.scss';

// Visual filters. Kept intentionally simple:
// - Global: every participant, ordered by XP (descending).
// - Semanal: a reduced "weekly leaders" subset (top 6 of the current order).
// - Turma: only participants from the current user's course.
const TABS = ['Global', 'Semanal', 'Turma'];

// The podium is rendered in the order 2nd -> 1st -> 3rd so the winner sits in
// the centre. Each entry maps a place to its icon and medal colour.
const PODIUM = [
  { place: 2, icon: Medal, variant: 'neutral' },
  { place: 1, icon: Trophy, variant: 'warning' },
  { place: 3, icon: Award, variant: 'primary' },
];

const Ranking = () => {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('Global');

  const { data, loading } = useAsync(() => rankingService.list(), { immediate: true, initialData: null });

  const items = data?.items ?? [];
  const me = data?.me ?? user?.id;

  // Ranking is always ordered by XP (descending) before any filter is applied.
  const ranked = useMemo(() => [...items].sort((a, b) => (b.xp ?? 0) - (a.xp ?? 0)), [items]);

  // Stable position map: searching or switching tabs never renumbers the list.
  const positionOf = useMemo(() => {
    const map = new Map();
    ranked.forEach((item, index) => map.set(item.id, index + 1));
    return map;
  }, [ranked]);

  const myPosition = me ? positionOf.get(me) ?? null : null;
  const podium = ranked.slice(0, 3);

  const visible = useMemo(() => {
    let list = ranked;
    const query = search.trim().toLowerCase();
    if (query) {
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(query) || String(item.studentNumber).includes(query),
      );
    }
    if (tab === 'Semanal') list = list.slice(0, 6);
    if (tab === 'Turma') list = list.filter((item) => item.course === user?.course);
    return list;
  }, [ranked, search, tab, user?.course]);

  const showEmpty = !loading && visible.length === 0;

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Comunidade"
        title="Ranking de estudantes"
        subtitle="Acompanha a classificacao por XP, descobre os participantes em destaque e compara o teu progresso com o resto da comunidade IPIB Code."
        actions={
          <Badge variant="primary" icon={Trophy}>
            {myPosition ? `A tua posicao: #${myPosition}` : 'A tua posicao: -'}
          </Badge>
        }
      />

      {/* ---------------- Podium (place order: 2nd, 1st, 3rd) ---------------- */}
      {!loading && podium.length > 0 && (
        <section className={styles.podium} aria-label="Podio do ranking">
          {PODIUM.map((entry, index) => {
            const student = podium[entry.place - 1];
            if (!student) return null;
            const Icon = entry.icon;
            return (
              <motion.article
                key={student.id}
                className={cx(styles.podiumCard, styles[`place${entry.place}`])}
                initial={{ opacity: 0, y: 40, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className={cx(styles.medal, styles[`medal${entry.place}`])}>
                  <Icon size={entry.place === 1 ? 30 : 24} />
                </span>
                <Avatar
                  src={student.avatar}
                  name={student.name}
                  size={entry.place === 1 ? 'xl' : 'lg'}
                  ring={entry.place === 1}
                />
                <span className={styles.podiumPlace}>#{entry.place}</span>
                <h3 className={styles.podiumName}>{student.name}</h3>
                <strong className={styles.podiumXp}>{formatNumber(student.xp)} XP</strong>
                <Badge variant={entry.variant} size="sm">
                  Nivel {student.level}
                </Badge>
                <div className={styles.podiumBadges}>
                  {(student.badges ?? []).map((badge) => (
                    <Badge key={badge} variant="purple" size="sm">
                      {badge}
                    </Badge>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </section>
      )}

      {loading && (
        <section className={styles.podium} aria-hidden="true">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} variant="rect" height={index === 1 ? 300 : 236} />
          ))}
        </section>
      )}

      {/* ---------------- Summary ---------------- */}
      <section className={styles.summary}>
        <StatCard
          label="Participantes"
          value={loading ? '-' : formatNumber(data?.total ?? items.length)}
          icon={Users}
          variant="primary"
          delay={0}
        />
        <StatCard
          label="A tua XP"
          value={loading ? '-' : formatNumber(user?.xp)}
          icon={Zap}
          variant="success"
          delay={0.06}
        />
        <StatCard
          label="Tua posicao"
          value={myPosition ? `#${myPosition}` : '-'}
          icon={Trophy}
          variant="warning"
          delay={0.12}
        />
      </section>

      {/* ---------------- Filters ---------------- */}
      <div className={styles.filters}>
        <label htmlFor="ranking-search" className="sr-only">
          Procurar estudante por nome ou numero
        </label>
        <div className={styles.search}>
          <Search size={17} aria-hidden="true" />
          <input
            id="ranking-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Procurar por nome ou numero de estudante..."
          />
        </div>

        <div className={styles.tabs} role="tablist" aria-label="Filtro do ranking">
          {TABS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              className={cx(styles.tab, tab === item && styles.tabActive)}
              onClick={() => setTab(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* ---------------- Leaderboard ---------------- */}
      <Card padding="none" className={styles.board}>
        <header className={styles.boardHead}>
          <span>#</span>
          <span>Estudante</span>
          <span className={styles.colCourse}>Curso</span>
          <span className={styles.colLevel}>Nivel</span>
          <span className={styles.colBadges}>Distincoes</span>
          <span className={styles.colXp}>XP</span>
        </header>

        {loading ? (
          <ul className={styles.list} aria-hidden="true">
            {Array.from({ length: 6 }).map((_, index) => (
              <li key={index} className={styles.row}>
                <Skeleton variant="circle" width={44} height={44} />
                <Skeleton variant="text" width="40%" />
                <Skeleton variant="text" width="30%" />
              </li>
            ))}
          </ul>
        ) : showEmpty ? (
          <div className={styles.emptyWrap}>
            <EmptyState
              icon={Search}
              title="Nenhum estudante encontrado"
              description="Nao encontramos resultados para os filtros aplicados. Tenta ajustar a pesquisa ou mudar de separador."
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearch('');
                    setTab('Global');
                  }}
                >
                  Limpar filtros
                </Button>
              }
            />
          </div>
        ) : (
          <ul className={styles.list}>
            {visible.map((item, index) => {
              const isMe = item.id === me;
              const position = positionOf.get(item.id) ?? index + 1;
              return (
                <motion.li
                  key={item.id}
                  className={cx(styles.row, isMe && styles.rowMe)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.3) }}
                >
                  <span className={cx(styles.rank, position <= 3 && styles.rankTop)}>
                    #{position}
                  </span>

                  <div className={styles.who}>
                    <Avatar src={item.avatar} name={item.name} size="md" />
                    <div className={styles.whoText}>
                      <span className={styles.name}>
                        <span className={styles.nameText}>{item.name}</span>
                        {isMe && (
                          <Badge variant="primary" size="sm">
                            Tu
                          </Badge>
                        )}
                      </span>
                      <span className={styles.studentNumber}>{item.studentNumber}</span>
                    </div>
                  </div>

                  <span className={styles.course}>{item.course}</span>

                  <span className={styles.level}>
                    <Badge variant="neutral" size="sm">
                      Nivel {item.level}
                    </Badge>
                  </span>

                  <div className={styles.badges}>
                    {(item.badges ?? []).length > 0 ? (
                      (item.badges ?? []).map((badge) => (
                        <Badge key={badge} variant="purple" size="sm">
                          {badge}
                        </Badge>
                      ))
                    ) : (
                      <span className={styles.noBadges}>-</span>
                    )}
                  </div>

                  <span className={styles.xp}>{formatNumber(item.xp)}</span>
                </motion.li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
};

export default Ranking;
