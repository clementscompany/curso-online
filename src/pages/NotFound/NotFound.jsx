import { motion } from 'framer-motion';
import { Home, Compass, ArrowLeft } from 'lucide-react';
import Button from '@/components/Button';
import Logo from '@/components/Logo';
import { ROUTES } from '@/utils/constants';
import styles from './NotFound.module.scss';

const NotFound = () => (
  <div className={styles.page}>
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Logo size="lg" />
      <span className={styles.code}>404</span>
      <h1>Pagina nao encontrada</h1>
      <p>
        O endereco que tentaste abrir nao existe ou foi movido. Verifica o link ou volta ao inicio da
        plataforma.
      </p>
      <div className={styles.actions}>
        <Button variant="primary" to={ROUTES.home} icon={Home}>
          Voltar ao inicio
        </Button>
        <Button variant="outline" to={ROUTES.courses} icon={Compass}>
          Explorar cursos
        </Button>
      </div>
      <button className={styles.back} onClick={() => window.history.back()}>
        <ArrowLeft size={15} /> Voltar a pagina anterior
      </button>
    </motion.div>
  </div>
);

export default NotFound;
