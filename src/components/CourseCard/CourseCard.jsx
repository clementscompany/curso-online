import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, BookOpen, Star, Users, Play } from 'lucide-react';
import Badge from '@/components/Badge';
import ProgressBar from '@/components/ProgressBar';
import Avatar from '@/components/Avatar';
import Button from '@/components/Button';
import { cx } from '@/utils/cx';
import { ROUTES, DIFFICULTY_VARIANT } from '@/utils/constants';
import { formatCompact } from '@/utils/formatters';
import styles from './CourseCard.module.scss';

const CourseCard = ({ course, variant = 'default', className }) => {
  const completed = course.progress >= 100;
  const ctaLabel = completed ? 'Rever curso' : course.progress > 0 ? 'Continuar' : 'Ver curso';

  return (
    <motion.article
      className={cx(styles.card, styles[variant], className)}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      <Link to={ROUTES.courseDetails(course.id)} className={styles.media}>
        <img src={course.image} alt={course.title} loading="lazy" />
        <div className={styles.mediaOverlay} />
        <div className={styles.tags}>
          <Badge variant="dark" size="sm">
            {course.category}
          </Badge>
          <Badge variant={DIFFICULTY_VARIANT[course.difficulty] ?? 'neutral'} size="sm">
            {course.difficulty}
          </Badge>
        </div>
        {course.enrolled && (
          <span className={styles.enrolled}>
            <Play size={12} /> Inscrito
          </span>
        )}
      </Link>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span>
            <Clock size={14} /> {course.duration} h
          </span>
          <span>
            <BookOpen size={14} /> {course.lessonsCount} licoes
          </span>
          <span>
            <Star size={14} /> {course.rating}
          </span>
        </div>

        <h3 className={styles.title}>
          <Link to={ROUTES.courseDetails(course.id)}>{course.title}</Link>
        </h3>

        {variant !== 'compact' && <p className={styles.description}>{course.description}</p>}

        <div className={styles.teacher}>
          <Avatar src={course.teacher.avatar} name={course.teacher.name} size="xs" />
          <span>{course.teacher.name}</span>
          <span className={styles.students}>
            <Users size={13} /> {formatCompact(course.studentsCount)}
          </span>
        </div>

        {course.enrolled && (
          <ProgressBar
            value={course.progress}
            size="sm"
            showValue
            label="Progresso"
            variant={completed ? 'success' : 'primary'}
          />
        )}

        <div className={styles.footer}>
          <Button
            to={ROUTES.courseDetails(course.id)}
            variant={course.enrolled ? 'primary' : 'outline'}
            size="sm"
            fullWidth
          >
            {ctaLabel}
          </Button>
        </div>
      </div>
    </motion.article>
  );
};

export default CourseCard;
