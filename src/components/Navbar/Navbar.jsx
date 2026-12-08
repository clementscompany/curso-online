import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, LayoutDashboard, LogOut, User, ChevronDown } from 'lucide-react';
import Button from '@/components/Button';
import Avatar from '@/components/Avatar';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import { useOutsideClick } from '@/hooks/useOutsideClick';
import { cx } from '@/utils/cx';
import { ROUTES } from '@/utils/constants';
import styles from './Navbar.module.scss';

const LINKS = [
  { label: 'Inicio', to: ROUTES.home, end: true },
  { label: 'Cursos', to: ROUTES.courses },
  { label: 'Desafios', to: ROUTES.challenges },
  { label: 'Ranking', to: ROUTES.ranking },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const menuRef = useOutsideClick(() => setMenuOpen(false), menuOpen);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate(ROUTES.home);
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Logo to={ROUTES.home} />

        <nav className={styles.links} aria-label="Navegacao principal">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => cx(styles.link, isActive && styles.active)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          {isAuthenticated ? (
            <div className={styles.profile} ref={menuRef}>
              <button className={styles.profileTrigger} onClick={() => setMenuOpen((value) => !value)}>
                <Avatar src={user?.avatar} name={user?.name} size="sm" />
                <span className={styles.profileName}>{user?.firstName ?? 'Estudante'}</span>
                <ChevronDown size={15} />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    className={styles.dropdown}
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Link to={ROUTES.dashboard} className={styles.dropdownItem}>
                      <LayoutDashboard size={16} /> Painel
                    </Link>
                    <Link to={ROUTES.profile} className={styles.dropdownItem}>
                      <User size={16} /> Perfil
                    </Link>
                    <button className={cx(styles.dropdownItem, styles.danger)} onClick={handleLogout}>
                      <LogOut size={16} /> Terminar sessao
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Button as="a" variant="ghost" to={ROUTES.login} className={styles.desktopOnly}>
                Entrar
              </Button>
              <Button variant="primary" to={ROUTES.register} className={styles.desktopOnly}>
                Criar conta
              </Button>
            </>
          )}

          <button className={styles.burger} onClick={() => setOpen((value) => !value)} aria-label="Abrir menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className={styles.mobileMenu}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.mobileInner}>
              {LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => cx(styles.mobileLink, isActive && styles.active)}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <div className={styles.mobileActions}>
                {isAuthenticated ? (
                  <Button variant="primary" fullWidth to={ROUTES.dashboard} onClick={() => setOpen(false)}>
                    Ir para o painel
                  </Button>
                ) : (
                  <>
                    <Button variant="outline" fullWidth to={ROUTES.login} onClick={() => setOpen(false)}>
                      Entrar
                    </Button>
                    <Button variant="primary" fullWidth to={ROUTES.register} onClick={() => setOpen(false)}>
                      Criar conta
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
