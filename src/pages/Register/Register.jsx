import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Award,
  BookOpen,
  Eye,
  EyeOff,
  Hash,
  Lock,
  Mail,
  Rocket,
  Target,
  User,
  UserPlus,
} from 'lucide-react';
import Button from '@/components/Button';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import { cx } from '@/utils/cx';
import {
  APP_FULL_NAME,
  MOTION,
  ROUTES,
  staggerContainer,
} from '@/utils/constants';
import styles from './Register.module.scss';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STUDENT_NUMBER_PATTERN = /^\d{4,}$/;

const BENEFITS = [
  {
    icon: Rocket,
    title: 'Comeca gratuitamente',
    description: 'Cria a tua conta sem custos e comeca a aprender hoje.',
  },
  {
    icon: BookOpen,
    title: 'Trilhas completas',
    description: 'Cursos guiados do nivel iniciante ao avancado.',
  },
  {
    icon: Target,
    title: 'Desafios praticos',
    description: 'Exercicios avaliados automaticamente para consolidar.',
  },
  {
    icon: Award,
    title: 'Certificacao IPIB',
    description: 'Certificados digitais emitidos pela instituicao.',
  },
];

const STATS = [
  { value: '12+', label: 'Cursos' },
  { value: '3.2k', label: 'Estudantes' },
  { value: '180+', label: 'Desafios' },
];

const STRENGTH_META = {
  0: { label: 'Introduz uma palavra-passe', variant: 'idle' },
  1: { label: 'Fraca', variant: 'danger' },
  2: { label: 'Media', variant: 'warning' },
  3: { label: 'Forte', variant: 'success' },
};

const scorePassword = (password) => {
  if (!password) return 0;

  let variety = 0;
  if (/[a-z]/.test(password)) variety += 1;
  if (/[A-Z]/.test(password)) variety += 1;
  if (/\d/.test(password)) variety += 1;
  if (/[^A-Za-z0-9]/.test(password)) variety += 1;

  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  score += Math.min(variety, 2);

  if (score <= 1) return 1;
  if (score <= 3) return 2;
  return 3;
};

const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    studentNumber: '',
    password: '',
    confirm: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [accepted, setAccepted] = useState(false);
  const [reveal, setReveal] = useState({ password: false, confirm: false });

  const strength = scorePassword(form.password);
  const strengthMeta = STRENGTH_META[strength];
  const segmentClass =
    strength === 3 ? styles.segSuccess : strength === 2 ? styles.segWarning : styles.segDanger;
  const labelClass =
    strength === 3
      ? styles.labelSuccess
      : strength === 2
        ? styles.labelWarning
        : strength >= 1
          ? styles.labelDanger
          : styles.labelIdle;

  const updateField = (key) => (event) => {
    const { value } = event.target;
    setForm((previous) => ({ ...previous, [key]: value }));
    setSubmitError(null);
    setFieldErrors((previous) => (previous[key] ? { ...previous, [key]: undefined } : previous));
  };

  const toggleReveal = (key) => setReveal((previous) => ({ ...previous, [key]: !previous[key] }));

  const handleAccept = (event) => {
    setAccepted(event.target.checked);
    setSubmitError(null);
    setFieldErrors((previous) => (previous.terms ? { ...previous, terms: undefined } : previous));
  };

  const validate = () => {
    const next = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const studentNumber = form.studentNumber.trim();

    if (!name) next.name = 'Introduz o teu nome completo.';
    else if (name.length < 3) next.name = 'O nome deve ter pelo menos 3 caracteres.';

    if (!email) next.email = 'Introduz o teu email.';
    else if (!EMAIL_PATTERN.test(email)) next.email = 'Introduz um email valido.';

    if (!studentNumber) next.studentNumber = 'Introduz o teu numero de estudante.';
    else if (!STUDENT_NUMBER_PATTERN.test(studentNumber))
      next.studentNumber = 'O numero de estudante deve ter pelo menos 4 digitos.';

    if (!form.password) next.password = 'Define uma palavra-passe.';
    else if (form.password.length < 6)
      next.password = 'A palavra-passe deve ter pelo menos 6 caracteres.';

    if (!form.confirm) next.confirm = 'Confirma a tua palavra-passe.';
    else if (form.confirm !== form.password) next.confirm = 'As palavras-passe nao coincidem.';

    if (!accepted) next.terms = 'Tens de aceitar os termos e condicoes.';

    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        studentNumber: form.studentNumber.trim(),
        password: form.password,
      });
      navigate(ROUTES.dashboard, { replace: true });
    } catch (error) {
      setSubmitError(
        error?.message || 'Nao foi possivel criar a conta. Verifica os teus dados e tenta novamente.',
      );
    }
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
              <h1 className={styles.formTitle}>Criar conta</h1>
              <p className={styles.formSubtitle}>
                Regista-te com os teus dados do IPIB e comeca a programar.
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
              <div className={cx(styles.field, fieldErrors.name && styles.fieldInvalid)}>
                <label htmlFor="register-name">Nome completo</label>
                <div className={styles.inputWrap}>
                  <User className={styles.inputIcon} size={18} aria-hidden="true" />
                  <input
                    id="register-name"
                    className={styles.input}
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Ana Domingos"
                    value={form.name}
                    onChange={updateField('name')}
                    aria-invalid={Boolean(fieldErrors.name)}
                  />
                </div>
                {fieldErrors.name && <span className={styles.fieldError}>{fieldErrors.name}</span>}
              </div>

              <div className={cx(styles.field, fieldErrors.email && styles.fieldInvalid)}>
                <label htmlFor="register-email">Email</label>
                <div className={styles.inputWrap}>
                  <Mail className={styles.inputIcon} size={18} aria-hidden="true" />
                  <input
                    id="register-email"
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

              <div className={cx(styles.field, fieldErrors.studentNumber && styles.fieldInvalid)}>
                <label htmlFor="register-student">Numero de estudante</label>
                <div className={styles.inputWrap}>
                  <Hash className={styles.inputIcon} size={18} aria-hidden="true" />
                  <input
                    id="register-student"
                    className={styles.input}
                    type="text"
                    inputMode="numeric"
                    name="studentNumber"
                    autoComplete="off"
                    placeholder="Ex: 20241234"
                    value={form.studentNumber}
                    onChange={updateField('studentNumber')}
                    aria-invalid={Boolean(fieldErrors.studentNumber)}
                  />
                </div>
                {fieldErrors.studentNumber && (
                  <span className={styles.fieldError}>{fieldErrors.studentNumber}</span>
                )}
              </div>

              <div className={cx(styles.field, fieldErrors.password && styles.fieldInvalid)}>
                <label htmlFor="register-password">Palavra-passe</label>
                <div className={cx(styles.inputWrap, styles.hasToggle)}>
                  <Lock className={styles.inputIcon} size={18} aria-hidden="true" />
                  <input
                    id="register-password"
                    className={styles.input}
                    type={reveal.password ? 'text' : 'password'}
                    name="password"
                    autoComplete="new-password"
                    placeholder="Minimo 6 caracteres"
                    value={form.password}
                    onChange={updateField('password')}
                    aria-invalid={Boolean(fieldErrors.password)}
                  />
                  <button
                    type="button"
                    className={styles.toggle}
                    onClick={() => toggleReveal('password')}
                    aria-label={reveal.password ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
                    aria-pressed={reveal.password}
                  >
                    {reveal.password ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {form.password && (
                  <div className={styles.strength}>
                    <div className={styles.strengthBars}>
                      {Array.from({ length: 3 }).map((_, index) => (
                        <span
                          key={index}
                          className={cx(
                            styles.strengthBar,
                            index < strength && segmentClass,
                          )}
                        />
                      ))}
                    </div>
                    <div className={styles.strengthMeta}>
                      <span>Seguranca</span>
                      <span className={cx(styles.strengthValue, labelClass)}>
                        {strengthMeta.label}
                      </span>
                    </div>
                  </div>
                )}

                {fieldErrors.password && (
                  <span className={styles.fieldError}>{fieldErrors.password}</span>
                )}
              </div>

              <div className={cx(styles.field, fieldErrors.confirm && styles.fieldInvalid)}>
                <label htmlFor="register-confirm">Confirmar palavra-passe</label>
                <div className={cx(styles.inputWrap, styles.hasToggle)}>
                  <Lock className={styles.inputIcon} size={18} aria-hidden="true" />
                  <input
                    id="register-confirm"
                    className={styles.input}
                    type={reveal.confirm ? 'text' : 'password'}
                    name="confirm"
                    autoComplete="new-password"
                    placeholder="Repete a palavra-passe"
                    value={form.confirm}
                    onChange={updateField('confirm')}
                    aria-invalid={Boolean(fieldErrors.confirm)}
                  />
                  <button
                    type="button"
                    className={styles.toggle}
                    onClick={() => toggleReveal('confirm')}
                    aria-label={reveal.confirm ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
                    aria-pressed={reveal.confirm}
                  >
                    {reveal.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {fieldErrors.confirm && (
                  <span className={styles.fieldError}>{fieldErrors.confirm}</span>
                )}
              </div>

              <div className={styles.termsBlock}>
                <label className={styles.terms}>
                  <input type="checkbox" checked={accepted} onChange={handleAccept} />
                  <span>
                    Aceito os <a href="#termos">termos e condicoes</a> e a politica de privacidade do
                    IPIB Code.
                  </span>
                </label>
                {fieldErrors.terms && <span className={styles.fieldError}>{fieldErrors.terms}</span>}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={loading}
                icon={UserPlus}
              >
                Criar conta
              </Button>
            </form>

            <p className={styles.footer}>
              Ja tens conta? <Link to={ROUTES.login}>Entra na tua conta</Link>
            </p>
          </motion.div>
        </section>

        {/* ---------------- Brand panel ---------------- */}
        <aside className={styles.brand}>
          <div className={styles.brandInner}>
            <Logo to={ROUTES.home} variant="light" size="lg" />

            <h2 className={styles.brandTitle}>Junta-te a comunidade do IPIB Code</h2>
            <p className={styles.brandText}>
              Aprende a programar com cursos interativos, desafios praticos e certificados
              reconhecidos pela instituicao.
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

            <div className={styles.brandStats}>
              {STATS.map((stat) => (
                <div key={stat.label} className={styles.brandStat}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.brandFoot}>
              Plataforma oficial do {APP_FULL_NAME}.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Register;
