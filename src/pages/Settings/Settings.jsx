import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Bell,
  Eye,
  EyeOff,
  Info,
  Lock,
  Monitor,
  Moon,
  Palette,
  ShieldCheck,
  Sun,
  Trash2,
  User,
} from 'lucide-react';
import { Button, Card, Modal, PageHeader } from '@/components';
import { useAuth } from '@/context/AuthContext';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { ROUTES } from '@/utils/constants';
import { cx } from '@/utils/cx';
import styles from './Settings.module.scss';

const SECTIONS = [
  { id: 'conta', label: 'Conta', icon: User },
  { id: 'seguranca', label: 'Seguranca', icon: ShieldCheck },
  { id: 'notificacoes', label: 'Notificacoes', icon: Bell },
  { id: 'aparencia', label: 'Aparencia', icon: Palette },
  { id: 'privacidade', label: 'Privacidade', icon: Lock },
  { id: 'perigo', label: 'Zona de perigo', icon: AlertTriangle },
];

const THEMES = [
  { value: 'claro', label: 'Tema claro', icon: Sun },
  { value: 'escuro', label: 'Tema escuro', icon: Moon },
  { value: 'sistema', label: 'Sistema', icon: Monitor },
];

// ---------- Local, reusable UI pieces (scoped to this page) ----------

const Toggle = ({ id, label, description, checked, onChange }) => (
  <div className={styles.toggleRow}>
    <div className={styles.toggleInfo}>
      <label htmlFor={id} className={styles.toggleLabel}>
        {label}
      </label>
      {description && <p className={styles.toggleDesc}>{description}</p>}
    </div>
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={cx(styles.switch, checked && styles.switchOn)}
      onClick={() => onChange(!checked)}
    >
      <span className={styles.knob} aria-hidden="true" />
    </button>
  </div>
);

const Panel = ({ title, description, danger = false, children }) => (
  <Card className={cx(styles.panel, danger && styles.panelDanger)}>
    <header className={styles.panelHead}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
    <div className={styles.panelBody}>{children}</div>
  </Card>
);

const PasswordField = ({ id, label, value, onChange, visible, onToggle }) => (
  <div className={styles.field}>
    <label htmlFor={id}>{label}</label>
    <div className={styles.inputWrap}>
      <input
        id={id}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="new-password"
      />
      <button
        type="button"
        className={styles.reveal}
        onClick={onToggle}
        aria-label={visible ? `Ocultar ${label}` : `Mostrar ${label}`}
      >
        {visible ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  </div>
);

const Settings = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState('conta');
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // ---------- Conta ----------
  const [account, setAccount] = useState({ name: '', course: '', year: '' });
  const [baseline, setBaseline] = useState({ name: '', course: '', year: '' });
  const [accountSaved, setAccountSaved] = useState(false);

  useEffect(() => {
    if (!user) return;
    const next = { name: user.name ?? '', course: user.course ?? '', year: user.year ?? '' };
    setAccount(next);
    setBaseline(next);
  }, [user?.id]);

  const accountChanged =
    account.name !== baseline.name ||
    account.course !== baseline.course ||
    String(account.year) !== String(baseline.year);

  const handleSaveAccount = () => {
    updateUser({ name: account.name, course: account.course, year: Number(account.year) || account.year });
    setBaseline({ ...account });
    setAccountSaved(true);
    timers.current.push(setTimeout(() => setAccountSaved(false), 2600));
  };

  // ---------- Seguranca ----------
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [reveal, setReveal] = useState({ current: false, next: false, confirm: false });
  const [pwMessage, setPwMessage] = useState(null);

  const strength = useMemo(() => {
    if (pw.next.length >= 10) return { label: 'Forte', variant: 'strong', bars: 3 };
    if (pw.next.length >= 6) return { label: 'Media', variant: 'medium', bars: 2 };
    if (pw.next.length > 0) return { label: 'Fraca', variant: 'weak', bars: 1 };
    return null;
  }, [pw.next]);

  const handleSubmitPassword = (event) => {
    event.preventDefault();
    if (pw.next.length < 6) {
      setPwMessage({ type: 'error', text: 'A nova palavra-passe deve ter pelo menos 6 caracteres.' });
      return;
    }
    if (pw.next !== pw.confirm) {
      setPwMessage({ type: 'error', text: 'A confirmacao nao corresponde a nova palavra-passe.' });
      return;
    }
    setPwMessage({ type: 'success', text: 'Palavra-passe atualizada com sucesso.' });
    setPw({ current: '', next: '', confirm: '' });
  };

  // ---------- Notificacoes ----------
  const [notifications, setNotifications] = useState({
    challenges: true,
    certificates: true,
    messages: true,
    weekly: false,
  });

  // ---------- Privacidade ----------
  const [privacy, setPrivacy] = useState({ publicProfile: true, showAchievements: true });

  // ---------- Aparencia (persisted) ----------
  const [theme, setTheme] = useLocalStorage('ipib.ui.theme', 'claro');
  const [language, setLanguage] = useLocalStorage('ipib.ui.language', 'pt');

  // ---------- Zona de perigo ----------
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const canDelete = confirmText.trim().toUpperCase() === 'APAGAR';

  const handleDelete = async () => {
    await logout();
    navigate(ROUTES.home);
  };

  const renderPanel = () => {
    switch (activeSection) {
      case 'conta':
        return (
          <Panel title="Conta" description="Gere os teus dados de identificacao na plataforma.">
            <div className={styles.readonlyList}>
              <div className={styles.readonlyRow}>
                <div>
                  <span className={styles.readonlyLabel}>Email institucional</span>
                  <strong>{user?.email}</strong>
                </div>
                <span className={styles.lockHint}>
                  <Lock size={13} aria-hidden="true" /> Nao editavel
                </span>
              </div>
              <div className={styles.readonlyRow}>
                <div>
                  <span className={styles.readonlyLabel}>Numero de estudante</span>
                  <strong>{user?.studentNumber}</strong>
                </div>
                <span className={styles.lockHint}>
                  <Lock size={13} aria-hidden="true" /> Nao editavel
                </span>
              </div>
            </div>

            <div className={styles.grid2}>
              <div className={styles.field}>
                <label htmlFor="acct-name">Nome completo</label>
                <input
                  id="acct-name"
                  type="text"
                  value={account.name}
                  onChange={(event) => setAccount((prev) => ({ ...prev, name: event.target.value }))}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="acct-course">Curso</label>
                <input
                  id="acct-course"
                  type="text"
                  value={account.course}
                  onChange={(event) => setAccount((prev) => ({ ...prev, course: event.target.value }))}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="acct-year">Ano</label>
                <input
                  id="acct-year"
                  type="number"
                  min="1"
                  max="6"
                  value={account.year}
                  onChange={(event) => setAccount((prev) => ({ ...prev, year: event.target.value }))}
                />
              </div>
            </div>

            <div className={styles.panelActions}>
              <Button variant="primary" onClick={handleSaveAccount} disabled={!accountChanged}>
                Guardar alteracoes
              </Button>
              {accountSaved && (
                <motion.span
                  className={styles.successNote}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  Dados atualizados com sucesso.
                </motion.span>
              )}
            </div>
          </Panel>
        );

      case 'seguranca':
        return (
          <Panel title="Seguranca" description="Altera a tua palavra-passe e mantem a conta protegida.">
            <form className={styles.form} onSubmit={handleSubmitPassword}>
              <PasswordField
                id="pw-current"
                label="Palavra-passe atual"
                value={pw.current}
                onChange={(value) => setPw((prev) => ({ ...prev, current: value }))}
                visible={reveal.current}
                onToggle={() => setReveal((prev) => ({ ...prev, current: !prev.current }))}
              />
              <PasswordField
                id="pw-next"
                label="Nova palavra-passe"
                value={pw.next}
                onChange={(value) => setPw((prev) => ({ ...prev, next: value }))}
                visible={reveal.next}
                onToggle={() => setReveal((prev) => ({ ...prev, next: !prev.next }))}
              />

              {strength && (
                <div className={styles.strength}>
                  <div className={styles.strengthBars}>
                    {[1, 2, 3].map((bar) => (
                      <span
                        key={bar}
                        className={cx(
                          styles.strengthBar,
                          bar <= strength.bars && styles[`strength${strength.variant}`],
                        )}
                      />
                    ))}
                  </div>
                  <span className={styles.strengthLabel}>Forca: {strength.label}</span>
                </div>
              )}

              <PasswordField
                id="pw-confirm"
                label="Confirmar nova palavra-passe"
                value={pw.confirm}
                onChange={(value) => setPw((prev) => ({ ...prev, confirm: value }))}
                visible={reveal.confirm}
                onToggle={() => setReveal((prev) => ({ ...prev, confirm: !prev.confirm }))}
              />

              <p className={styles.hint}>A palavra-passe deve ter pelo menos 6 caracteres.</p>

              <div className={styles.panelActions}>
                <Button variant="primary" type="submit">
                  Atualizar palavra-passe
                </Button>
                {pwMessage && (
                  <span
                    className={
                      pwMessage.type === 'success' ? styles.successNote : styles.errorNote
                    }
                  >
                    {pwMessage.text}
                  </span>
                )}
              </div>
            </form>
          </Panel>
        );

      case 'notificacoes':
        return (
          <Panel title="Notificacoes" description="Escolhe que avisos queres receber da plataforma.">
            <div className={styles.toggleList}>
              <Toggle
                id="notif-challenges"
                label="Novos desafios"
                description="Recebe um aviso sempre que um novo desafio for publicado."
                checked={notifications.challenges}
                onChange={(value) => setNotifications((prev) => ({ ...prev, challenges: value }))}
              />
              <Toggle
                id="notif-certificates"
                label="Certificados emitidos"
                description="Sera avisado quando um certificado ficar disponivel."
                checked={notifications.certificates}
                onChange={(value) => setNotifications((prev) => ({ ...prev, certificates: value }))}
              />
              <Toggle
                id="notif-messages"
                label="Mensagens de docentes"
                description="Alertas imediatos sobre mensagens dos teus professores."
                checked={notifications.messages}
                onChange={(value) => setNotifications((prev) => ({ ...prev, messages: value }))}
              />
              <Toggle
                id="notif-weekly"
                label="Resumo semanal por email"
                description="Um resumo do teu progresso enviado todas as segundas-feiras."
                checked={notifications.weekly}
                onChange={(value) => setNotifications((prev) => ({ ...prev, weekly: value }))}
              />
            </div>
          </Panel>
        );

      case 'aparencia':
        return (
          <Panel title="Aparencia" description="Personaliza o tema e o idioma da interface.">
            <div className={styles.appearanceBlock}>
              <span className={styles.blockLabel}>Tema da interface</span>
              <div className={styles.segmented} role="radiogroup" aria-label="Tema da interface">
                {THEMES.map((option) => {
                  const Icon = option.icon;
                  const active = theme === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={cx(styles.segment, active && styles.segmentActive)}
                      onClick={() => setTheme(option.value)}
                    >
                      <Icon size={16} aria-hidden="true" />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="ui-language">Idioma</label>
              <select
                id="ui-language"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
              >
                <option value="pt">Portugues</option>
                <option value="en">Ingles</option>
              </select>
            </div>

            <p className={styles.hint}>
              As preferencias visuais sao guardadas neste dispositivo e aplicadas de imediato.
            </p>
          </Panel>
        );

      case 'privacidade':
        return (
          <Panel title="Privacidade" description="Controla a visibilidade do teu perfil na comunidade.">
            <div className={styles.toggleList}>
              <Toggle
                id="priv-ranking"
                label="Perfil publico no ranking"
                description="O teu nome e posicao ficam visiveis na classificacao geral."
                checked={privacy.publicProfile}
                onChange={(value) => setPrivacy((prev) => ({ ...prev, publicProfile: value }))}
              />
              <Toggle
                id="priv-achievements"
                label="Mostrar as minhas conquistas"
                description="As tuas conquistas ficam visiveis para outros estudantes."
                checked={privacy.showAchievements}
                onChange={(value) => setPrivacy((prev) => ({ ...prev, showAchievements: value }))}
              />
            </div>

            <div className={styles.infoBox}>
              <Info size={16} aria-hidden="true" />
              <p>
                Os teus dados sao utilizados apenas para personalizar a experiencia de aprendizagem
                no IPIB Code e nunca sao partilhados com terceiros.
              </p>
            </div>
          </Panel>
        );

      case 'perigo':
        return (
          <Panel
            danger
            title="Zona de perigo"
            description="Estas acoes sao permanentes e nao podem ser revertidas."
          >
            <div className={styles.dangerRow}>
              <div>
                <strong>Apagar conta</strong>
                <p>
                  Remove definitivamente o teu perfil, o progresso nos cursos e todos os certificados.
                </p>
              </div>
              <Button
                variant="danger"
                icon={Trash2}
                onClick={() => {
                  setConfirmText('');
                  setDeleteOpen(true);
                }}
              >
                Apagar conta
              </Button>
            </div>
          </Panel>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Conta"
        title="Configuracoes"
        subtitle="Gere as tuas preferencias de conta, seguranca, notificacoes e privacidade no IPIB Code."
      />

      <div className={styles.layout}>
        <nav className={styles.nav} aria-label="Seccoes das configuracoes">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const active = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                className={cx(
                  styles.navItem,
                  active && styles.navActive,
                  section.id === 'perigo' && styles.navDanger,
                )}
                aria-current={active ? 'true' : undefined}
                onClick={() => setActiveSection(section.id)}
              >
                {active && (
                  <motion.span
                    className={styles.navIndicator}
                    layoutId="settings-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon size={17} aria-hidden="true" />
                <span>{section.label}</span>
              </button>
            );
          })}
        </nav>

        <div className={styles.panelArea}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPanel()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Modal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Apagar conta"
        description="Esta acao e permanente e nao pode ser revertida."
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteOpen(false)}>
              Cancelar
            </Button>
            <Button variant="danger" disabled={!canDelete} onClick={handleDelete}>
              Apagar definitivamente
            </Button>
          </>
        }
      >
        <div className={styles.field}>
          <label htmlFor="confirm-delete">
            Escreve <strong>APAGAR</strong> para confirmar
          </label>
          <input
            id="confirm-delete"
            type="text"
            value={confirmText}
            onChange={(event) => setConfirmText(event.target.value)}
            placeholder="APAGAR"
            autoComplete="off"
          />
        </div>
        <div className={styles.warnBox}>
          <AlertTriangle size={16} aria-hidden="true" />
          <p>
            Ao confirmar, todos os teus dados serao removidos permanentemente e nao poderao ser
            recuperados.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default Settings;
