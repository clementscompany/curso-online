import { cx } from '@/utils/cx';
import styles from './Badge.module.scss';

const Badge = ({ children, variant = 'neutral', size = 'md', icon: Icon, dot = false, className }) => (
  <span className={cx(styles.badge, styles[variant], styles[size], className)}>
    {dot && <span className={styles.dot} />}
    {Icon && <Icon size={size === 'sm' ? 12 : 14} />}
    {children}
  </span>
);

export default Badge;
