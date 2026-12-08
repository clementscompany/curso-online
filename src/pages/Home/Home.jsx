import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  Flame,
  GraduationCap,
  MonitorPlay,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
} from 'lucide-react';
import Button from '@/components/Button';
import Badge from '@/components/Badge';
import CourseCard from '@/components/CourseCard';
import SectionHeading from '@/components/SectionHeading';
import Avatar from '@/components/Avatar';
import Skeleton from '@/components/Skeleton';
import { contentService } from '@/services/dashboardService';
import { useAsync } from '@/hooks/useAsync';
import { heroIllustration } from '@/utils/images';
import { APP_FULL_NAME } from '@/utils/constants';
import { formatCompact } from '@/utils/formatters';
import styles from './Home.module.scss';

const WHY_FEATURES = [
  {
    icon: MonitorPlay,
    title: 'Aulas interativas',
    description: 'Video-aulas, artigos e exemplos de codigo executavel em cada licao.',
    variant: 'primary',
  },
  {
    icon: Code2,
    title: 'Editor no navegador',
    description: 'Escreve, executa e valida codigo sem instalar nada no teu computador.',
    variant: 'purple',
  },
  {
    icon: Target,
    title: 'Desafios praticos',
    description: 'Consolida o conhecimento com exercicios avaliados automaticamente.',
    variant: 'warning',
  },
  {
    icon: TrendingUp,
    title: 'Progresso visivel',
    description: 'Acompanha o teu avanco, XP, conquistas e nivel em tempo real.',
    variant: 'success',
  },
  {
    icon: Award,
    title: 'Certificados validos',
    description: 'Recebe certificados digitais emitidos pelo IPIB ao concluir cursos.',
    variant: 'primary',
  },
  {
    icon: ShieldCheck,
    title: 'Conteudo curado',
    description: 'Programa alinhado com o plano curricular e os docentes da instituicao.',
    variant: 'danger',
  },
];

const STEPS = [
  { number: '01', title: 'Cria a tua conta', description: 'Regista-te com o teu numero de estudante do IPIB.', icon: GraduationCap },
  { number: '02', title: 'Escolhe um curso', description: 'Explora cursos por categoria e nivel de dificuldade.', icon: BookOpen },
  { number: '03', title: 'Pratica a programar', description: 'Escreve codigo no editor integrado e resolve desafios.', icon: Code2 },
  { number: '04', title: 'Certifica-te', description: 'Conclui o curso e descarrega o teu certificado digital.', icon: Award },
];

const Home = () => {
  const { data, loading } = useAsync(() => contentService.getLanding(), { initialData: null });

  const featured = data?.featured ?? [];
  const stats = data?.stats ?? [];
  const testimonials = data?.testimonials ?? [];

  return (
    <div className={styles.page}>
      {/* ---------------- Hero ---------------- */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <motion.div
            className={styles.heroCopy}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Badge variant="primary" icon={Sparkles} className={styles.heroBadge}>
              Plataforma oficial do {APP_FULL_NAME}
            </Badge>

            <h1 className={styles.heroTitle}>
              Aprende a programar com <span className="text-primary">pratica real</span> e
              acompanhamento continuo.
            </h1>

            <p className={styles.heroText}>
              Cursos interativos, desafios de codigo e certificados reconhecidos. Desenvolve as
              competencias digitais que o mercado de trabalho procura, no teu proprio ritmo.
            </p>

            <div className={styles.heroActions}>
              <Button variant="primary" size="lg" to="/registar" icon={Rocket}>
                Comecar Aprendizagem
              </Button>
              <Button variant="outline" size="lg" to="/cursos" icon={ArrowRight} iconRight>
                Explorar Cursos
              </Button>
            </div>

            <ul className={styles.heroHighlights}>
              <li>
                <Flame size={16} /> Aprendizagem guiada
              </li>
              <li>
                <Star size={16} /> 4.9 de satisfacao
              </li>
              <li>
                <Award size={16} /> Certificado digital
              </li>
            </ul>
          </motion.div>

          <motion.div
            className={styles.heroVisual}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={heroIllustration()} alt="Estudantes a programar no IPIB Code" className={styles.heroImage} />

            <motion.div
              className={`${styles.floatingCard} ${styles.cardCode}`}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className={styles.codeHeader}>
                <i /> <i /> <i />
              </span>
              <pre>
                <code>{`function progresso(aluno) {\n  return aluno.xp > 1000\n    ? 'Nivel 12'\n    : 'Continua!';  \n}`}</code>
              </pre>
            </motion.div>

            <motion.div
              className={`${styles.floatingCard} ${styles.cardXp}`}
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            >
              <div className={styles.xpIcon}>
                <TrendingUp size={18} />
              </div>
              <div>
                <strong>+320 XP</strong>
                <span>esta semana</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- Statistics strip ---------------- */}
      <section className={styles.statsStrip}>
        <div className={styles.statsInner}>
          {loading
            ? Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} height={54} />)
            : stats.map((stat, index) => (
                <motion.div
                  key={stat.id}
                  className={styles.statItem}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <strong>
                    {formatCompact(stat.value)}
                    {stat.suffix}
                  </strong>
                  <span>{stat.label}</span>
                </motion.div>
              ))}
        </div>
      </section>

      {/* ---------------- Featured courses ---------------- */}
      <section className={styles.section}>
        <SectionHeading
          eyebrow="Cursos em destaque"
          title="Comeca pelos cursos mais procurados"
          description="Selecao dos cursos com melhor avaliacao entre os estudantes do IPIB."
          actions={
            <Button variant="ghost" to="/cursos" icon={ArrowRight} iconRight>
              Ver todos
            </Button>
          }
        />

        <div className={styles.courseGrid}>
          {loading
            ? Array.from({ length: 3 }).map((_, index) => <Skeleton key={index} variant="card" />)
            : featured.map((course) => (
                <CourseCard key={course.id} course={course} variant="featured" />
              ))}
        </div>
      </section>

      {/* ---------------- Why IPIB Code ---------------- */}
      <section className={styles.sectionAlt}>
        <div className={styles.sectionInner}>
          <SectionHeading
            align="center"
            eyebrow="Porque o IPIB Code"
            title="Tudo o que precisas para dominar programacao"
            description="Uma plataforma pensada para o contexto academico angolano, com ferramentas modernas de aprendizagem."
          />

          <div className={styles.featureGrid}>
            {WHY_FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  className={styles.featureCard}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                >
                  <span className={`${styles.featureIcon} ${styles[feature.variant]}`}>
                    <Icon size={22} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Learning process ---------------- */}
      <section className={styles.section}>
        <SectionHeading
          eyebrow="Como funciona"
          title="O teu percurso em quatro passos"
          description="Do primeiro registo ao certificado final, tudo acontece dentro da plataforma."
        />

        <ol className={styles.steps}>
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.number}
                className={styles.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className={styles.stepMark}>
                  <Icon size={20} />
                </div>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.li>
            );
          })}
        </ol>
      </section>

      {/* ---------------- Statistics band ---------------- */}
      <section className={styles.band}>
        <div className={styles.bandInner}>
          <div className={styles.bandCopy}>
            <h2>Resultados que falam por si</h2>
            <p>
              Milhares de estudantes ja utilizam o IPIB Code para desenvolver competencias tecnicas
              e melhorar o seu desempenho academico.
            </p>
            <Button variant="white" size="lg" to="/registar">
              Criar conta gratuita
            </Button>
          </div>

          <div className={styles.bandStats}>
            {stats.map((stat) => (
              <div key={stat.id} className={styles.bandStat}>
                <strong>
                  {formatCompact(stat.value)}
                  {stat.suffix}
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Testimonials ---------------- */}
      <section className={styles.section}>
        <SectionHeading
          align="center"
          eyebrow="Testemunhos"
          title="O que dizem os nossos estudantes e docentes"
        />

        <div className={styles.testimonialGrid}>
          {loading
            ? Array.from({ length: 3 }).map((_, index) => <Skeleton key={index} variant="card" height={220} />)
            : testimonials.map((item, index) => (
                <motion.figure
                  key={item.id}
                  className={styles.testimonial}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                >
                  <div className={styles.rating}>
                    {Array.from({ length: item.rating }).map((_, starIndex) => (
                      <Star key={starIndex} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>
                    <Avatar src={item.avatar} name={item.name} size="sm" />
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
        </div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
      <section className={styles.finalCta}>
        <div className={styles.finalInner}>
          <h2>Pronto para escrever a tua primeira linha de codigo?</h2>
          <p>Cria a tua conta gratuita e comeca hoje o teu percurso no IPIB Code.</p>
          <div className={styles.finalActions}>
            <Button variant="primary" size="lg" to="/registar" icon={Rocket}>
              Comecar Aprendizagem
            </Button>
            <Button variant="outline" size="lg" to="/cursos">
              Explorar Cursos
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
