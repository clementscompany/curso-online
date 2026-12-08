import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Award,
  Code2,
  Eye,
  EyeOff,
  Info,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import Button from '@/components/Button';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import { storage } from '@/utils/storage';
import { cx } from '@/utils/cx';
import {
  APP_FULL_NAME,
  MOTION,
  ROUTES,
  STORAGE_KEYS,
  staggerContainer,
} from '@/utils/constants';
import styles from './Login.module.scss';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEMO_CREDENTIALS = { email: 'ana.domingos@ipib.ao', password: '1234' };

const BENEFITS = [
  {
    icon: Code2,
    title: 'Editor integrado',
    description: 'Escreve e executa codigo diretamente no navegador.',
  },
  {
    icon: TrendingUp,
    title: 'Progresso guardado',
    description: 'Retoma licoes e desafios exatamente onde paraste.',
  },
  {
    icon: Award,
    title: 'Certificados digitais',
    description: 'Descarrega certificados validos emitidos pelo IPIB.',
  },
  {
    icon: ShieldCheck,
    title: 'Acesso seguro',
    description: 'A tua conta e os teus dados ficam protegidos.',
  },
];

const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ ...DEMO_CREDENTIALS });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(() => storage.get(STORAGE_KEYS.remember, true));
  const [showForgot, setShowForgot] = useState(false);

  const updateField = (key) => (event) => {
    const { value } = event.target;
    setForm((previous) => ({ ...previous, [key]: value }));
    setSubmitError(null);
    setFieldErrors((previous) => (previous[key] ? { ...previous, [key]: undefined } : previous));
  };

  const validate = () => {
    const next = {};
    const email = form.email.trim();

    if (!email) next.email = 'Introduz o teu email.';
    else if (!EMAIL_PATTERN.test(email)) next.email = 'Introduz um email valido.';

    if (!form.password) next.password = 'Introduz a tua palavra-passe.';

    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError(null);
    setShowForgot(false);
    if (!validate()) return;

    try {
      await login({ email: form.email.trim(), password: form.password });
      if (remember) storage.set(STORAGE_KEYS.remember, true);
      else storage.remove(STORAGE_KEYS.remember);
      navigate(location.state?.from || ROUTES.dashboard, { replace: true });
    } catch (error) {
      setSubmitError(
        error?.message || 'Nao foi possivel entrar. Verifica os teus dados e tenta novamente.',
      );
    }
  };

  const useDemo = () => {
    setForm({ ...DEMO_CREDENTIALS });
    setFieldErrors({});
    setSubmitError(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        {/* ---------------- Form panel ---------------- */}
        <section className={styles.panel}>
          <motion.div
            className={styles.formCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <header className={styles.formHead}>
              <h1 className={styles.formTitle}>Entrar na plataforma</h1>
              <p className={styles.formSubtitle}>
                Acede a tua conta do IPIB Code e continua a aprender.
              </p>
            </header>

            {submitError && (
              <motion.div
                className={styles.alert}
                role="alert"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <AlertCircle size={18} aria-hidden="true" />
                <span>{submitError}</span>
              </motion.div>
            )}

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={cx(styles.field, fieldErrors.email && styles.fieldInvalid)}>
                <label htmlFor="login-email">Email</label>
                <div className={styles.inputWrap}>
                  <Mail className={styles.inputIcon} size={18} aria-hidden="true" />
                  <input
                    id="login-email"
                    className={styles.input}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="nome@ipib.ao"
                    value={form.email}
                    onChange={updateField('email')}
                    aria-invalid={Boolean(fieldErrors.email)}
                  />
                </div>
                {fieldErrors.email && <span className={styles.fieldError}>{fieldErrors.email}</span>}
              </div>

              <div className={cx(styles.field, fieldErrors.password && styles.fieldInvalid)}>
                <label htmlFor="login-password">Palavra-passe</label>
                <div className={cx(styles.inputWrap, styles.hasToggle)}>
                  <Lock className={styles.inputIcon} size={18} aria-hidden="true" />
                  <input
                    id="login-password"
                    className={styles.input}
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="current-password"
                    placeholder="A tua palavra-passe"
                    value={form.password}
                    onChange={updateField('password')}
                    aria-invalid={Boolean(fieldErrors.password)}
                  />
                  <button
                    type="button"
                    className={styles.toggle}
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <span className={styles.fieldError}>{fieldErrors.password}</span>
                )}
              </div>

              <div className={styles.row}>
                <label className={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                  />
                  <span>Lembrar-me</span>
                </label>
                <button
                  type="button"
                  className={styles.forgot}
                  onClick={() => setShowForgot((value) => !value)}
                >
                  Esqueci a palavra-passe
                </button>
              </div>

              {showForgot && (
                <motion.div
                  className={styles.info}
                  role="status"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Info size={16} aria-hidden="true" />
                  <p>
                    Envia um pedido de reposicao para a secretaria do IPIB ou contacta
                    suporte@ipib.ao. Vais receber um link para definir uma nova palavra-passe.
                  </p>
                </motion.div>
              )}

              <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} icon={LogIn}>
                Entrar
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                fullWidth
                icon={Sparkles}
                onClick={useDemo}
              >
                Usar credenciais de demonstracao
              </Button>
            </form>

            <p className={styles.footer}>
              Ainda nao tens conta? <Link to={ROUTES.register}>Cria uma conta</Link>
            </p>
          </motion.div>
        </section>

        {/* ---------------- Brand panel ---------------- */}
        <aside className={styles.brand}>
          <div className={styles.brandInner}>
            <Logo to={ROUTES.home} variant="light" size="lg" />

            <h2 className={styles.brandTitle}>Continua a tua jornada de programacao</h2>
            <p className={styles.brandText}>
              Acede aos teus cursos, desafios e certificados num so lugar. Retoma exatamente onde
              ficaste.
            </p>

            <motion.ul
              className={styles.benefits}
              variants={staggerContainer(0.1, 0.2)}
              initial="hidden"
              animate="visible"
            >
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <motion.li key={benefit.title} variants={MOTION.fadeUp}>
                    <span className={styles.benefitIcon}>
                      <Icon size={20} />
                    </span>
                    <div className={styles.benefitCopy}>
                      <strong>{benefit.title}</strong>
                      <span>{benefit.description}</span>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>

            <div className={styles.brandFoot}>
              Plataforma oficial do {APP_FULL_NAME}.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Login;
