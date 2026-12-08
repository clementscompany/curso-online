import { cx } from '@/utils/cx';
import styles from './PageHeader.module.scss';

const PageHeader = ({ title, subtitle, eyebrow, actions, children, className }) => (
  <header className={cx(styles.header, className)}>
    <div className={styles.text}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h1 className={styles.title}>{title}</h1>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      {children}
    </div>
    {actions && <div className={styles.actions}>{actions}</div>}
  </header>
);

export default PageHeader;
