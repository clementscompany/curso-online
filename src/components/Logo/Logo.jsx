import { Link } from 'react-router-dom';
import { cx } from '@/utils/cx';
import { APP_NAME } from '@/utils/constants';
import emblem from '@/assets/images/emblema_IMIB_sem_fundo.svg';
import styles from './Logo.module.scss';

const Logo = ({ to = '/', size = 'md', variant = 'default', showText = true, className }) => (
  <Link to={to} className={cx(styles.logo, styles[size], styles[variant], className)} aria-label={APP_NAME}>
    <img className={styles.mark} src={emblem} alt="" aria-hidden="true" />
    {showText && (
      <span className={styles.text}>
        IPIB<span className={styles.accent}>Code</span>
      </span>
    )}
  </Link>
);

export default Logo;
