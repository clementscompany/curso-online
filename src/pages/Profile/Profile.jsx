import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  Code2,
  Flame,
  GraduationCap,
  Layers,
  MapPin,
  Pencil,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Modal,
  ProgressBar,
  Skeleton,
  StatCard,
} from '@/components';
import { useAsync } from '@/hooks/useAsync';
import { useAuth } from '@/context/AuthContext';
import { contentService } from '@/services/dashboardService';
import { formatDate, formatNumber, formatRelative, xpProgressInLevel } from '@/utils/formatters';
import { LEVEL_STEP, ROUTES } from '@/utils/constants';
import { cx } from '@/utils/cx';
import styles from './Profile.module.scss';

// Maps the icon string stored on an achievement to a lucide component.
const ACHIEVEMENT_ICONS = { flame: Flame, code: Code2, trophy: Trophy, target: Target };

// Maps an activity type to its timeline icon.
const ACTIVITY_ICONS = {
  lesson: BookOpen,
  challenge: Code2,
  course: GraduationCap,
  achievement: Trophy,
};

// Keeps the timeline colour classes distinct from the achievement tile class.
const ACTIVITY_CLASS = {
  lesson: 'typeLesson',
  challenge: 'typeChallenge',
  course: 'typeCourse',
  achievement: 'typeAchievement',
};

const Profile = () => {
  const { user: authUser, updateUser } = useAuth();
  const [editOpen, setEditOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: '', bio: '', location: '' });
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const { data, loading } = useAsync(
    () => (authUser?.id ? contentService.getProfile(authUser.id) : Promise.resolve(null)),
    { deps: [authUser?.id] },
  );

  // The auth context user is authoritative for editable identity fields, while
  // the fetched profile adds activity and certificates. Merging keeps the UI
  // resilient (graceful fallback) and reflects local profile edits immediately.
  const user = useMemo(
    () => ({ ...(data?.user ?? {}), ...(authUser ?? {}) }),
    [data, authUser],
  );
  const activity = data?.activity ?? [];
  const certificates = data?.certificates ?? [];

  const progress = useMemo(() => xpProgressInLevel(user.xp ?? 0, LEVEL_STEP), [user.xp]);
  const nextLevel = (user.level ?? 1) + 1;
  const remaining = Math.max(0, progress.required - progress.current);

  const openEdit = () => {
    setForm({ name: user.name ?? '', bio: user.bio ?? '', location: user.location ?? '' });
    setEditOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    updateUser({ name: form.name, bio: form.bio, location: form.location });
    setEditOpen(false);
    setSaved(true);
    timers.current.push(setTimeout(() => setSaved(false), 2600));
  };

  if (loading && !data) {
    return (
      <div className={styles.page}>
        <Skeleton variant="rect" height={220} />
        <div className={styles.columns}>
          <div className={styles.col}>
            <Skeleton variant="card" height={260} />
            <Skeleton variant="card" height={260} />
          </div>
          <div className={styles.col}>
            <Skeleton variant="card" height={240} />
            <Skeleton variant="card" height={280} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* ---------------- Hero ---------------- */}
      <motion.section
        className={styles.hero}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={styles.cover}
          style={user?.cover ? { backgroundImage: `url(${user.cover})` } : undefined}
        >
          <span className={styles.coverOverlay} />
        </div>

        <div className={styles.heroBody}>
          <Avatar
            src={user?.avatar}
            name={user?.name}
            size="xl"
            ring
            status="online"
            className={styles.heroAvatar}
          />

          <div className={styles.heroText}>
            <div className={styles.heroTop}>
              <h1>{user?.name}</h1>
              <Badge variant="primary" icon={Zap}>
                Nivel {user?.level}
              </Badge>
            </div>

            <ul className={styles.heroMeta}>
              <li>Estudante #{user?.studentNumber}</li>
              <li>{user?.course}</li>
              <li>{user?.year}o ano</li>
              <li>
                <MapPin size={14} aria-hidden="true" /> {user?.location}
              </li>
              <li>
                <CalendarDays size={14} aria-hidden="true" /> Membro desde {formatDate(user?.joinedAt)}
              </li>
            </ul>

            <p className={styles.bio}>{user?.bio}</p>
          </div>

          <div className={styles.heroAction}>
            <Button variant="primary" icon={Pencil} onClick={openEdit}>
              Editar perfil
            </Button>
          </div>
        </div>

        {saved && (
          <motion.p
            className={styles.savedNote}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Perfil atualizado com sucesso.
          </motion.p>
        )}
      </motion.section>

      {/* ---------------- XP progress ---------------- */}
      <Card className={styles.xpCard}>
        <div className={styles.cardHead}>
          <div>
            <span className={styles.eyebrow}>Progresso de nivel</span>
            <h3>Nivel {user?.level}</h3>
          </div>
          <Badge variant="purple" icon={Zap}>
            {formatNumber(progress.current)} / {formatNumber(progress.required)} XP
          </Badge>
        </div>
        <ProgressBar value={progress.percent} showValue variant="primary" size="lg" />
        <p className={styles.xpHint}>
          Faltam <strong>{formatNumber(remaining)} XP</strong> para alcancar o nivel {nextLevel}.
        </p>
      </Card>

      {/* ---------------- Quick stats ---------------- */}
      <section className={styles.stats}>
        <StatCard label="Nivel" value={user?.level} icon={Layers} variant="primary" delay={0} />
        <StatCard
          label="XP total"
          value={formatNumber(user?.xp)}
          icon={Zap}
          variant="success"
          delay={0.04}
        />
        <StatCard
          label="Horas de estudo"
          value={`${formatNumber(user?.studyHours)} h`}
          icon={CalendarDays}
          variant="purple"
          delay={0.08}
        />
        <StatCard
          label="Licoes concluidas"
          value={formatNumber(user?.completedLessons)}
          icon={BookOpen}
          variant="primary"
          delay={0.12}
        />
        <StatCard
          label="Desafios resolvidos"
          value={formatNumber(user?.completedChallenges)}
          icon={Target}
          variant="warning"
          delay={0.16}
        />
        <StatCard
          label="Ranking"
          value={user?.rank ? `#${user.rank}` : '-'}
          icon={Trophy}
          variant="danger"
          delay={0.2}
        />
      </section>

      {/* ---------------- Columns ---------------- */}
      <div className={styles.columns}>
        <div className={styles.col}>
          {/* Skills */}
          <Card className={styles.panel}>
            <div className={styles.cardHead}>
              <h3>Competencias</h3>
              <Badge variant="neutral" size="sm">
                {user?.skills?.length ?? 0} areas
              </Badge>
            </div>
            <ul className={styles.skills}>
              {(user?.skills ?? []).map((skill, index) => (
                <motion.li
                  key={skill.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                >
                  <div className={styles.skillTop}>
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <ProgressBar value={skill.level} size="sm" variant="primary" />
                </motion.li>
              ))}
            </ul>
          </Card>

          {/* Achievements */}
          <Card className={styles.panel}>
            <div className={styles.cardHead}>
              <h3>Conquistas</h3>
              <Badge variant="warning" size="sm">
                {user?.achievements?.length ?? 0}
              </Badge>
            </div>
            <div className={styles.achievements}>
              {(user?.achievements ?? []).map((achievement, index) => {
                const Icon = ACHIEVEMENT_ICONS[achievement.icon] ?? Award;
                return (
                  <motion.div
                    key={achievement.id}
                    className={styles.achievement}
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                  >
                    <span className={styles.achievementIcon}>
                      <Icon size={18} />
                    </span>
                    <div className={styles.achievementBody}>
                      <strong>{achievement.title}</strong>
                      <p>{achievement.description}</p>
                      <span className={styles.achievementDate}>
                        {formatDate(achievement.unlockedAt)}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        </div>

        <div className={styles.col}>
          {/* Certificates */}
          <Card className={styles.panel}>
            <div className={styles.cardHead}>
              <h3>Certificados</h3>
              <Button variant="ghost" size="sm" to={ROUTES.certificates} icon={ArrowRight} iconRight>
                Ver todos
              </Button>
            </div>
            {certificates.length === 0 ? (
              <p className={styles.muted}>Ainda nao tens certificados emitidos.</p>
            ) : (
              <ul className={styles.certList}>
                {certificates.map((cert) => (
                  <li key={cert.id} className={styles.certItem}>
                    <span className={styles.certIcon}>
                      <Award size={16} />
                    </span>
                    <div className={styles.certBody}>
                      <strong>{cert.title}</strong>
                      <span>{formatDate(cert.issueDate)}</span>
                    </div>
                    <Badge variant="success" size="sm">
                      {cert.hours} h
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          {/* Activity */}
          <Card className={styles.panel}>
            <div className={styles.cardHead}>
              <h3>Historico de atividade</h3>
            </div>
            {activity.length === 0 ? (
              <p className={styles.muted}>Sem atividade registada ate ao momento.</p>
            ) : (
              <ol className={styles.timeline}>
                {activity.map((item) => {
                  const Icon = ACTIVITY_ICONS[item.type] ?? Activity;
                  return (
                    <li key={item.id} className={styles.timelineItem}>
                      <span className={cx(styles.timelineIcon, styles[ACTIVITY_CLASS[item.type]])}>
                        <Icon size={15} />
                      </span>
                      <div className={styles.timelineBody}>
                        <strong>{item.title}</strong>
                        <span>
                          {item.course} / {formatRelative(item.date)}
                        </span>
                      </div>
                      {item.xp > 0 && (
                        <Badge variant="success" size="sm">
                          +{item.xp} XP
                        </Badge>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </Card>
        </div>
      </div>

      {/* ---------------- Edit modal ---------------- */}
      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title="Editar perfil"
        description="Atualiza os teus dados publicos na plataforma."
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setEditOpen(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit" form="profile-form">
              Guardar alteracoes
            </Button>
          </>
        }
      >
        <form id="profile-form" className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="profile-name">Nome completo</label>
            <input
              id="profile-name"
              type="text"
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="profile-bio">Biografia</label>
            <textarea
              id="profile-bio"
              rows={4}
              value={form.bio}
              onChange={(event) => setForm((prev) => ({ ...prev, bio: event.target.value }))}
              placeholder="Escreve algumas palavras sobre ti..."
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="profile-location">Localizacao</label>
            <input
              id="profile-location"
              type="text"
              value={form.location}
              onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}
              placeholder="Cidade, Pais"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Profile;
