import { motion } from 'framer-motion';
import { cx } from '@/utils/cx';
import styles from './Card.module.scss';

const MotionDiv = motion.div;

const Card = ({
  children,
  padding = 'md',
  hoverable = false,
  as: Tag = MotionDiv,
  className,
  ...props
}) => (
  <Tag
    className={cx(styles.card, styles[`padding-${padding}`], hoverable && styles.hoverable, className)}
    whileHover={hoverable ? { y: -5 } : undefined}
    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
    {...props}
  >
    {children}
  </Tag>
);

export default Card;
