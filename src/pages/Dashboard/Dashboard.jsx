import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Code2,
  Flame,
  Mail,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import Button from '@/components/Button';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import Avatar from '@/components/Avatar';
import CourseCard from '@/components/CourseCard';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import StatCard from '@/components/StatCard';
import EmptyState from '@/components/EmptyState';
import Skeleton from '@/components/Skeleton';
import { LineChart, BarChart } from '@/components/Charts';
import { dashboardService } from '@/services/dashboardService';
import { useAsync } from '@/hooks/useAsync';
import { useAuth } from '@/context/AuthContext';
import { ROUTES, MOTION, staggerContainer } from '@/utils/constants';
import { formatNumber, formatDate, formatRelative } from '@/utils/formatters';
import { cx } from '@/utils/cx';
import styles from './Dashboard.module.scss';

const ACHIEVEMENT_ICONS = {
  flame: Flame,
  code: Code2,
  trophy: Trophy,
  target: Target,
};

const Dashboard = () => {
  const { user } = useAuth();
  const { data: overview, loading } = useAsync(() => dashboardService.getOverview());
  const { data: messages, loading: messagesLoading } = useAsync(
    () => dashboardService.getMessages(),
    { initialData: [] },
  );

  const cards = overview?.cards ?? {};
  const inProgress = overview?.inProgress ?? [];
  const activity = overview?.activity ?? [];
  const weeklyActivity = overview?.weeklyActivity ?? [];
  const monthlyProgress = overview?.monthlyProgress ?? [];
  const achievements = user?.achievements ?? overview?.user?.achievements ?? [];
  const inbox = Array.isArray(messages) ? messages : [];
  const firstName = user?.firstName ?? overview?.user?.firstName ?? 'estudante';

  const statCards = [
    {
      label: 'Progresso de aprendizagem',
      value: cards.progress ?? 0,
      suffix: '%',
      icon: TrendingUp,
      variant: 'primary',
      trend: 6,
    },
    {
      label: 'Pontos XP',
      value: formatNumber(cards.xp ?? 0),
      icon: Zap,
      variant: 'warning',
      trend: 12,
    },
    {
      label: 'Cursos concluidos',
      value: cards.completedCourses ?? 0,
      icon: Award,
      variant: 'success',
      trend: 3,
    },
    {
      label: 'Horas de estudo',
      value: cards.studyHours ?? 0,
      icon: Clock,
      variant: 'purple',
      trend: 9,
    },
    {
      label: 'Conquistas',
      value: cards.achievements ?? 0,
      icon: Trophy,
      variant: 'danger',
      trend: 25,
    },
  ];

  return (
    <motion.div
      className={styles.page}
      variants={staggerContainer(0.08)}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        eyebrow="Painel"
        title={`Bem-vindo de volta, ${firstName}`}
        subtitle="Acompanha o teu progresso, a tua atividade e as tuas conquistas no IPIB Code."
        actions={
          <Button to={ROUTES.courses} icon={BookOpen}>
            Explorar cursos
          </Button>
        }
      />

      <div className={styles.body}>
        {/* ---------------- Statistics ---------------- */}
        <motion.section className={styles.statsGrid} variants={MOTION.fadeUp} aria-label="Resumo do desempenho">
          {loading
            ? Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} variant="card" height={116} />
              ))
            : statCards.map((stat, index) => (
                <StatCard
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  icon={stat.icon}
                  variant={stat.variant}
                  trend={stat.trend}
                  delay={index * 0.06}
                />
              ))}
        </motion.section>

        {/* ---------------- Charts ---------------- */}
        <motion.section className={styles.chartsGrid} variants={MOTION.fadeUp}>
          <Card className={styles.chartCard}>
            <div className={styles.chartHead}>
              <h2>Progresso de aprendizagem</h2>
              <span className={styles.legend}>
                <i className={styles.legendDotPrimary} /> Progresso mensal (%)
              </span>
            </div>
            {loading ? <Skeleton variant="rect" height={240} /> : <LineChart data={monthlyProgress} />}
            <p className={styles.chartNote}>Evolucao do teu progresso medio nos ultimos meses.</p>
          </Card>

          <Card className={styles.chartCard}>
            <div className={styles.chartHead}>
              <h2>Atividade semanal</h2>
              <span className={styles.legend}>
                <i className={styles.legendDotPurple} /> Minutos por dia
              </span>
            </div>
            {loading ? (
              <Skeleton variant="rect" height={240} />
            ) : (
              <BarChart data={weeklyActivity} color="#1cc80b" />
            )}
            <p className={styles.chartNote}>Tempo de estudo dedicado em cada dia da semana.</p>
          </Card>
        </motion.section>

        {/* ---------------- Continue learning ---------------- */}
        <motion.section className={styles.continueSection} variants={MOTION.fadeUp}>
          <SectionHeading
            eyebrow="O teu percurso"
            title="Continuar a aprender"
            description="Retoma os cursos em que ja estas inscrito e continua de onde ficaste."
            actions={
              <Button variant="ghost" to={ROUTES.courses} icon={ArrowRight} iconRight>
                Ver catalogo
              </Button>
            }
          />

          {loading ? (
            <div className={styles.continueGrid}>
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} variant="card" height={280} />
              ))}
            </div>
          ) : inProgress.length > 0 ? (
            <div className={styles.continueGrid}>
              {inProgress.map((course) => (
                <motion.div key={course.id} variants={MOTION.fadeUp}>
                  <CourseCard course={course} variant="compact" />
                </motion.div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="Sem cursos em progresso"
              description="Ainda nao tens cursos a decorrer. Explora o catalogo e comeca uma nova aprendizagem."
              action={
                <Button to={ROUTES.courses} icon={BookOpen}>
                  Explorar catalogo
                </Button>
              }
            />
          )}
        </motion.section>

        {/* ---------------- Achievements + Activity ---------------- */}
        <motion.section className={styles.bottomGrid} variants={MOTION.fadeUp}>
          <Card className={styles.panel}>
            <div className={styles.panelHead}>
              <h2>Conquistas recentes</h2>
              <Badge variant="primary" size="sm">
                {achievements.length}
              </Badge>
            </div>

            {loading ? (
              <Skeleton variant="rect" height={200} />
            ) : (
              <ul className={styles.achievementList}>
                {achievements.map((achievement) => {
                  const Icon = ACHIEVEMENT_ICONS[achievement.icon] ?? Award;
                  return (
                    <li key={achievement.id}>
                      <span className={styles.achievementIcon}>
                        <Icon size={18} />
                      </span>
                      <div className={styles.achievementBody}>
                        <strong>{achievement.title}</strong>
                        <p>{achievement.description}</p>
                      </div>
                      <span className={styles.achievementDate}>
                        {formatDate(achievement.unlockedAt)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <Card className={styles.panel}>
            <div className={styles.panelHead}>
              <h2>Atividade recente</h2>
              <Badge variant="neutral" size="sm">
                {activity.length} registos
              </Badge>
            </div>

            {loading ? (
              <Skeleton variant="rect" height={200} />
            ) : (
              <ul className={styles.timeline}>
                {activity.map((item) => (
                  <li key={item.id} className={styles.timelineItem}>
                    <span className={cx(styles.timelineDot, styles[item.type])} />
                    <div className={styles.timelineBody}>
                      <strong>{item.title}</strong>
                      <span className={styles.timelineMeta}>
                        {item.course} . {formatDate(item.date)}
                      </span>
                    </div>
                    {item.xp > 0 && (
                      <Badge variant="success" size="sm">
                        +{item.xp} XP
                      </Badge>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </motion.section>

        {/* ---------------- Messages ---------------- */}
        <motion.section
          id="mensagens"
          className={cx(styles.continueSection, styles.messagesSection)}
          variants={MOTION.fadeUp}
        >
          <SectionHeading
            eyebrow="Caixa de entrada"
            title="Mensagens"
            description="Mensagens dos docentes e da secretaria academica."
          />

          <Card className={styles.panel}>
            {messagesLoading ? (
              <div className={styles.skeletonStack}>
                {Array.from({ length: 3 }).map((_, index) => (
                  <Skeleton key={index} variant="rect" height={64} />
                ))}
              </div>
            ) : inbox.length > 0 ? (
              <ul className={styles.messageList}>
                {inbox.map((message) => (
                  <li
                    key={message.id}
                    className={cx(styles.messageRow, message.unread && styles.unread)}
                  >
                    <Avatar src={message.avatar} name={message.from} size="sm" />
                    <div className={styles.messageBody}>
                      <strong>{message.from}</strong>
                      <p>{message.preview}</p>
                    </div>
                    <div className={styles.messageMeta}>
                      <span>{formatRelative(message.date)}</span>
                      {message.unread && <span className={styles.unreadDot} aria-label="Mensagem nao lida" />}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                icon={Mail}
                title="Sem mensagens"
                description="A tua caixa de entrada esta vazia de momento."
              />
            )}
          </Card>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default Dashboard;
