import { useState } from 'react';
import { cx } from '@/utils/cx';
import { initials as getInitials } from '@/utils/formatters';
import styles from './Avatar.module.scss';

const SIZE_MAP = {
  xs: 28,
  sm: 36,
  md: 44,
  lg: 56,
  xl: 80,
  '2xl': 112,
};

const Avatar = ({ src, name = '', size = 'md', status, ring = false, className }) => {
  const [failed, setFailed] = useState(false);
  const dimension = typeof size === 'number' ? size : SIZE_MAP[size] ?? SIZE_MAP.md;
  const fallback = getInitials(name);

  return (
    <span
      className={cx(styles.avatar, ring && styles.ring, className)}
      style={{ '--avatar-size': `${dimension}px`, '--avatar-font': `${Math.round(dimension / 2.6)}px` }}
    >
      {src && !failed ? (
        <img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span className={styles.fallback}>{fallback || '?'}</span>
      )}
      {status && <span className={cx(styles.status, styles[status])} />}
    </span>
  );
};

export default Avatar;
