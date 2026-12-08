import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Puzzle,
  Code2,
  Trophy,
  Award,
  MessageSquare,
  User,
  Settings,
  LogOut,
  ChevronsLeft,
  Flame,
} from 'lucide-react';
import Logo from '@/components/Logo';
import Avatar from '@/components/Avatar';
import ProgressBar from '@/components/ProgressBar';
import { useAuth } from '@/context/AuthContext';
import { useCourses } from '@/context/CoursesContext';
import { cx } from '@/utils/cx';
import { ROUTES, LEVEL_STEP } from '@/utils/constants';
import { xpProgressInLevel } from '@/utils/formatters';
import styles from './Sidebar.module.scss';

const Sidebar = ({ collapsed = false, mobileOpen = false, onToggle, onNavigate }) => {
  const { user, logout } = useAuth();
  const { continueCourses } = useCourses();
  const navigate = useNavigate();

  const nextLesson = (() => {
    const course = continueCourses[0];
    if (!course) return ROUTES.courses;
    const lesson = course.modules.flatMap((module) => module.lessons).find((item) => !item.completed);
    return lesson ? ROUTES.lesson(course.id, lesson.id) : ROUTES.courseDetails(course.id);
  })();

  const sections = [
    {
      title: 'Aprendizagem',
      items: [
        { label: 'Painel', to: ROUTES.dashboard, icon: LayoutDashboard },
        { label: 'Cursos', to: ROUTES.courses, icon: BookOpen },
        { label: 'Licoes', to: nextLesson, icon: GraduationCap },
        { label: 'Desafios', to: ROUTES.challenges, icon: Puzzle },
        { label: 'Editor de codigo', to: ROUTES.editor, icon: Code2 },
      ],
    },
    {
      title: 'Progresso',
      items: [
        { label: 'Ranking', to: ROUTES.ranking, icon: Trophy },
        { label: 'Certificados', to: ROUTES.certificates, icon: Award },
        { label: 'Mensagens', to: `${ROUTES.dashboard}#mensagens`, icon: MessageSquare },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', to: ROUTES.profile, icon: User },
        { label: 'Configuracoes', to: ROUTES.settings, icon: Settings },
      ],
    },
  ];

  const { percent } = xpProgressInLevel(user?.xp ?? 0, LEVEL_STEP);

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.home);
  };

  return (
    <aside className={cx(styles.sidebar, collapsed && styles.collapsed, mobileOpen && styles.mobileOpen)}>
      <div className={styles.header}>
        <Logo to={ROUTES.dashboard} size={collapsed ? 'sm' : 'md'} showText={!collapsed} />
        <button className={styles.toggle} onClick={onToggle} aria-label="Recolher menu">
          <ChevronsLeft size={18} className={cx(styles.toggleIcon, collapsed && styles.flipped)} />
        </button>
      </div>

      <nav className={styles.nav}>
        {sections.map((section) => (
          <div key={section.title} className={styles.section}>
            {!collapsed && <span className={styles.sectionTitle}>{section.title}</span>}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isHash = item.to.includes('#');
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === ROUTES.dashboard}
                  className={({ isActive }) =>
                    cx(styles.item, isActive && !isHash && styles.active, collapsed && styles.iconOnly)
                  }
                  onClick={onNavigate}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={19} className={styles.itemIcon} />
                  {!collapsed && <span className={styles.itemLabel}>{item.label}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className={styles.footer}>
        {!collapsed && (
          <motion.div
            className={styles.levelCard}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className={styles.levelTop}>
              <span className={styles.levelBadge}>
                <Flame size={14} /> Nivel {user?.level ?? 1}
              </span>
              <span className={styles.streak}>{user?.streak ?? 0} dias</span>
            </div>
            <ProgressBar value={percent} size="sm" showValue />
          </motion.div>
        )}

        <div className={styles.userBox}>
          <Avatar src={user?.avatar} name={user?.name} size="sm" status="online" />
          {!collapsed && (
            <div className={styles.userInfo}>
              <strong>{user?.name}</strong>
              <span>{user?.studentNumber}</span>
            </div>
          )}
          <button className={styles.logout} onClick={handleLogout} aria-label="Terminar sessao">
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
