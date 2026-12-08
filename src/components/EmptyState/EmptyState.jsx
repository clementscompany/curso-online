import { motion } from 'framer-motion';
import styles from './EmptyState.module.scss';

const EmptyState = ({ icon: Icon, title, description, action }) => (
  <motion.div
    className={styles.empty}
    initial={{ opacity: 0, scale: 0.97 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.35 }}
  >
    <div className={styles.icon}>{Icon && <Icon size={26} />}</div>
    <h3 className={styles.title}>{title}</h3>
    {description && <p className={styles.description}>{description}</p>}
    {action && <div className={styles.action}>{action}</div>}
  </motion.div>
);

export default EmptyState;
