import { cx } from '@/utils/cx';
import styles from './Skeleton.module.scss';

/**
 * Loading placeholder.
 * @param {{variant?: 'text'|'rect'|'circle'|'card', width?: string|number, height?: string|number, count?: number, className?: string}} props
 */
const Skeleton = ({ variant = 'text', width, height, count = 1, className }) => (
  <>
    {Array.from({ length: count }).map((_, index) => (
      <span
        key={index}
        className={cx(styles.skeleton, styles[variant], className)}
        style={{ width, height }}
        aria-hidden="true"
      />
    ))}
  </>
);

export default Skeleton;
