import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cx } from '@/utils/cx';
import styles from './StatCard.module.scss';

const StatCard = ({ label, value, icon: Icon, variant = 'primary', trend, suffix, className, delay = 0 }) => (
  <motion.div
    className={cx(styles.card, className)}
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    <div className={cx(styles.icon, styles[variant])}>{Icon && <Icon size={20} />}</div>
    <div className={styles.body}>
      <span className={styles.label}>{label}</span>
      <strong className={styles.value}>
        {value}
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </strong>
      {typeof trend === 'number' && (
        <span className={cx(styles.trend, trend >= 0 ? styles.up : styles.down)}>
          {trend >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {Math.abs(trend)}% esta semana
        </span>
      )}
    </div>
  </motion.div>
);

export default StatCard;
