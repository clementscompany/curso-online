import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, Download, Eye, Share2, TrendingUp } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Logo,
  Modal,
  PageHeader,
  Skeleton,
  StatCard,
} from '@/components';
import { useAsync } from '@/hooks/useAsync';
import { useAuth } from '@/context/AuthContext';
import { certificateService } from '@/services/dashboardService';
import { formatDate, formatNumber } from '@/utils/formatters';
import { cx } from '@/utils/cx';
import styles from './Certificates.module.scss';

// Grades look like "Excelente (18/20)". We extract the numeric score so the
// average can be computed for the summary row.
const parseGrade = (grade) => {
  const match = String(grade ?? '').match(/(\d+(?:[.,]\d+)?)\s*\/\s*20/);
  return match ? Number(match[1].replace(',', '.')) : null;
};

const Certificates = () => {
  const { user } = useAuth();
  const { data: certificates, loading } = useAsync(() => certificateService.list(), {
    immediate: true,
    initialData: [],
  });

  const [activeCert, setActiveCert] = useState(null);
  const [fileState, setFileState] = useState({});
  const [feedback, setFeedback] = useState(null);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const totalHours = useMemo(
    () => certificates.reduce((sum, cert) => sum + (cert.hours ?? 0), 0),
    [certificates],
  );

  const averageGrade = useMemo(() => {
    const grades = certificates.map((cert) => parseGrade(cert.grade)).filter((value) => value !== null);
    if (!grades.length) return null;
    return Math.round((grades.reduce((sum, value) => sum + value, 0) / grades.length) * 10) / 10;
  }, [certificates]);

  const handleDownload = (cert) => {
    setFileState((previous) => ({ ...previous, [cert.id]: 'preparing' }));
    timers.current.push(
      setTimeout(() => {
        setFileState((previous) => ({ ...previous, [cert.id]: 'ready' }));
      }, 1200),
      setTimeout(() => {
        setFileState((previous) => ({ ...previous, [cert.id]: 'idle' }));
      }, 4200),
    );
  };

  const showFeedback = (cert, message) => {
    setFeedback({ id: cert.id, message });
    timers.current.push(setTimeout(() => setFeedback(null), 2600));
  };

  const handleShare = async (cert) => {
    const text = `Certificado IPIB Code: ${cert.title} (credencial ${cert.credentialId})`;
    const url = `${window.location.origin}${window.location.pathname}#${cert.credentialId}`;
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: cert.title, text, url });
        showFeedback(cert, 'Certificado partilhado com sucesso.');
      } else if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(cert.credentialId);
        showFeedback(cert, 'ID da credencial copiado para a area de transferencia.');
      } else {
        showFeedback(cert, 'A partilha nao esta disponivel neste dispositivo.');
      }
    } catch {
      // The user dismissed the native share sheet or the API is blocked.
    }
  };

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="Conquistas"
        title="Os meus certificados"
        subtitle="Todos os certificados digitais emitidos pelo Instituto Politecnico Industrial de Benguela. Partilha, descarrega ou consulta os detalhes de cada credencial."
      />

      {/* ---------------- Summary ---------------- */}
      <section className={styles.summary}>
        <StatCard
          label="Certificados"
          value={loading ? '-' : formatNumber(certificates.length)}
          icon={Award}
          variant="primary"
          delay={0}
        />
        <StatCard
          label="Horas certificadas"
          value={loading ? '-' : `${formatNumber(totalHours)} h`}
          icon={Clock}
          variant="success"
          delay={0.06}
        />
        <StatCard
          label="Media de classificacao"
          value={loading || averageGrade === null ? '-' : `${averageGrade}/20`}
          icon={TrendingUp}
          variant="warning"
          delay={0.12}
        />
      </section>

      {/* ---------------- Certificates ---------------- */}
      {loading ? (
        <div className={styles.grid} aria-hidden="true">
          {Array.from({ length: 2 }).map((_, index) => (
            <Skeleton key={index} variant="card" height={360} />
          ))}
        </div>
      ) : certificates.length === 0 ? (
        <EmptyState
          icon={Award}
          title="Ainda nao tens certificados"
          description="Conclui um curso para receberes o teu primeiro certificado digital emitido pelo IPIB."
          action={
            <Button variant="primary" to="/cursos">
              Explorar cursos
            </Button>
          }
        />
      ) : (
        <div className={styles.grid}>
          {certificates.map((cert, index) => {
            const state = fileState[cert.id] ?? 'idle';
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.32), ease: [0.16, 1, 0.3, 1] }}
              >
                <Card padding="none" className={styles.certCard}>
                  <header className={styles.certBand}>
                    <span className={styles.certBandIcon}>
                      <Award size={22} />
                    </span>
                    <div className={styles.certBandText}>
                      <h3>{cert.title}</h3>
                      <span>Certificado profissional</span>
                    </div>
                    <Badge variant="success" size="sm" dot>
                      Valido
                    </Badge>
                  </header>

                  <div className={styles.certBody}>
                    <dl className={styles.rows}>
                      <div className={styles.rowItem}>
                        <dt>Emitido em</dt>
                        <dd>{formatDate(cert.issueDate)}</dd>
                      </div>
                      <div className={styles.rowItem}>
                        <dt>Docente</dt>
                        <dd>{cert.teacher}</dd>
                      </div>
                      <div className={styles.rowItem}>
                        <dt>Horas</dt>
                        <dd>{cert.hours} h</dd>
                      </div>
                      <div className={styles.rowItem}>
                        <dt>Classificacao</dt>
                        <dd>{cert.grade}</dd>
                      </div>
                      <div className={styles.rowItem}>
                        <dt>ID de credencial</dt>
                        <dd className={cx(styles.mono)}>{cert.credentialId}</dd>
                      </div>
                    </dl>
                  </div>

                  <footer className={styles.certFooter}>
                    <Button
                      variant="primary"
                      size="sm"
                      icon={Download}
                      loading={state === 'preparing'}
                      onClick={() => handleDownload(cert)}
                    >
                      {state === 'preparing'
                        ? 'A preparar ficheiro...'
                        : state === 'ready'
                          ? 'Ficheiro pronto'
                          : 'Descarregar'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      icon={Share2}
                      onClick={() => handleShare(cert)}
                    >
                      Partilhar
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Eye}
                      onClick={() => setActiveCert(cert)}
                    >
                      Ver detalhes
                    </Button>
                  </footer>

                  {feedback?.id === cert.id && (
                    <motion.p
                      className={styles.feedback}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {feedback.message}
                    </motion.p>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ---------------- Detail modal ---------------- */}
      <Modal
        isOpen={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
        title="Detalhes do certificado"
        description={activeCert ? `Credencial ${activeCert.credentialId}` : undefined}
        size="lg"
        footer={
          activeCert && (
            <>
              <Button variant="ghost" onClick={() => setActiveCert(null)}>
                Fechar
              </Button>
              <Button variant="primary" icon={Download} onClick={() => handleDownload(activeCert)}>
                Descarregar
              </Button>
            </>
          )
        }
      >
        {activeCert && (
          <div className={styles.preview}>
            <div className={styles.previewInner}>
              <header className={styles.previewHead}>
                <Logo to={undefined} size="lg" />
                <span className={styles.previewEyebrow}>Certificado de conclusao</span>
              </header>

              <p className={styles.previewText}>Certificamos que</p>
              <h3 className={styles.previewName}>{user?.name ?? 'Estudante IPIB'}</h3>
              <p className={styles.previewText}>concluiu com aproveitamento o curso</p>
              <h4 className={styles.previewCourse}>{activeCert.title}</h4>

              <div className={styles.previewMeta}>
                <div>
                  <span>Classificacao</span>
                  <strong>{activeCert.grade}</strong>
                </div>
                <div>
                  <span>Carga horaria</span>
                  <strong>{activeCert.hours} h</strong>
                </div>
                <div>
                  <span>Emitido em</span>
                  <strong>{formatDate(activeCert.issueDate)}</strong>
                </div>
              </div>

              <footer className={styles.previewFoot}>
                <span className={styles.previewId}>ID: {activeCert.credentialId}</span>
                <span className={styles.previewId}>{activeCert.teacher}</span>
              </footer>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Certificates;
