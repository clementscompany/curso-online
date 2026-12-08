import { motion } from 'framer-motion';
import { cx } from '@/utils/cx';
import styles from './SectionHeading.module.scss';

const SectionHeading = ({ eyebrow, title, description, align = 'left', actions, className }) => (
  <motion.div
    className={cx(styles.heading, styles[align], className)}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
  >
    <div>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
    {actions && <div className={styles.actions}>{actions}</div>}
  </motion.div>
);

export default SectionHeading;
