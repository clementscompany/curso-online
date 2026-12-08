import { motion } from 'framer-motion';
import { cx } from '@/utils/cx';
import { formatPercent } from '@/utils/formatters';
import styles from './ProgressBar.module.scss';

const ProgressBar = ({
  value = 0,
  max = 100,
  label,
  showValue = false,
  size = 'md',
  variant = 'primary',
  striped = false,
  className,
}) => {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cx(styles.wrapper, className)}>
      {(label || showValue) && (
        <div className={styles.header}>
          {label && <span className={styles.label}>{label}</span>}
          {showValue && <span className={styles.value}>{formatPercent(percent)}</span>}
        </div>
      )}
      <div
        className={cx(styles.track, styles[size])}
        role="progressbar"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.span
          className={cx(styles.fill, styles[variant], striped && styles.striped)}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
