import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cx } from '@/utils/cx';
import styles from './Button.module.scss';

const MotionButton = motion.button;
const MotionLink = motion(Link);

const iconSize = (size) => (size === 'lg' ? 20 : size === 'sm' ? 16 : 18);

const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconRight = false,
    loading = false,
    fullWidth = false,
    to,
    href,
    children,
    className,
    disabled,
    ...props
  },
  ref,
) {
  const Comp = to ? MotionLink : href ? motion.a : MotionButton;
  const linkProps = to ? { to } : href ? { href } : {};
  const isDisabled = disabled || loading;

  const classes = cx(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    !children && styles.iconOnly,
    className,
  );

  return (
    <Comp
      ref={ref}
      className={classes}
      whileHover={isDisabled ? undefined : { y: -2 }}
      whileTap={isDisabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      aria-disabled={isDisabled}
      disabled={Comp === MotionButton ? isDisabled : undefined}
      {...linkProps}
      {...props}
    >
      {loading ? (
        <Loader2 className={styles.spinner} size={iconSize(size)} />
      ) : (
        Icon && !iconRight && <Icon size={iconSize(size)} className={styles.icon} />
      )}
      {children && <span className={styles.label}>{children}</span>}
      {Icon && iconRight && !loading && <Icon size={iconSize(size)} className={styles.icon} />}
    </Comp>
  );
});

export default Button;
