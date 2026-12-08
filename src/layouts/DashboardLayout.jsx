import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, HelpCircle, Menu, Search, X, CheckCheck } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import Avatar from '@/components/Avatar';
import Badge from '@/components/Badge';
import { useAuth } from '@/context/AuthContext';
import { useOutsideClick } from '@/hooks/useOutsideClick';
import { useDebounce } from '@/hooks/useDebounce';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { dashboardService } from '@/services/dashboardService';
import { cx } from '@/utils/cx';
import { ROUTES } from '@/utils/constants';
import { formatRelative } from '@/utils/formatters';
import styles from './DashboardLayout.module.scss';

const DashboardLayout = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const debouncedSearch = useDebounce(search, 350);

  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const notificationsRef = useOutsideClick(() => setNotificationsOpen(false), notificationsOpen);

  useEffect(() => {
    dashboardService.getNotifications().then(setNotifications);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const unread = notifications.filter((item) => !item.read).length;

  const handleSearch = (event) => {
    event.preventDefault();
    const term = debouncedSearch.trim();
    navigate(term ? `${ROUTES.courses}?q=${encodeURIComponent(term)}` : ROUTES.courses);
  };

  return (
    <div className={cx(styles.layout, collapsed && isDesktop && styles.collapsed)}>
      <Sidebar
        collapsed={isDesktop && collapsed}
        mobileOpen={mobileOpen}
        onToggle={() => setCollapsed((value) => !value)}
        onNavigate={() => setMobileOpen(false)}
      />

      <AnimatePresence>
        {mobileOpen && !isDesktop && (
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className={styles.main}>
        <header className={styles.header}>
          <button className={styles.burger} onClick={() => setMobileOpen(true)} aria-label="Abrir menu">
            <Menu size={20} />
          </button>

          <form className={styles.search} onSubmit={handleSearch} role="search">
            <Search size={17} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Procurar cursos, licoes ou desafios..."
              aria-label="Procurar"
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Limpar">
                <X size={15} />
              </button>
            )}
          </form>

          <div className={styles.headerActions}>
            <Link to={ROUTES.editor} className={styles.iconButton} aria-label="Editor de codigo">
              <HelpCircle size={19} />
            </Link>

            <div className={styles.notifications} ref={notificationsRef}>
              <button
                className={styles.iconButton}
                onClick={() => setNotificationsOpen((value) => !value)}
                aria-label="Notificacoes"
              >
                <Bell size={19} />
                {unread > 0 && <span className={styles.dot}>{unread}</span>}
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    className={styles.panel}
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className={styles.panelHeader}>
                      <strong>Notificacoes</strong>
                      <span>
                        <CheckCheck size={14} /> {unread} novas
                      </span>
                    </div>
                    <ul className={styles.panelList}>
                      {notifications.map((item) => (
                        <li key={item.id} className={cx(!item.read && styles.unread)}>
                          <div>
                            <strong>{item.title}</strong>
                            <p>{item.description}</p>
                          </div>
                          <span>{formatRelative(item.date)}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to={ROUTES.profile} className={styles.profileChip}>
              <Avatar src={user?.avatar} name={user?.name} size="sm" />
              <span className={styles.profileMeta}>
                <strong>{user?.name}</strong>
                <Badge variant="primary" size="sm">
                  Nivel {user?.level}
                </Badge>
              </span>
            </Link>
          </div>
        </header>

        <motion.main
          key={location.pathname}
          className={styles.content}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
};

export default DashboardLayout;
