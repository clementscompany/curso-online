import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RefreshCw, Search, SearchX, X } from 'lucide-react';
import Button from '@/components/Button';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import CourseCard from '@/components/CourseCard';
import PageHeader from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';
import Skeleton from '@/components/Skeleton';
import courseService from '@/services/courseService';
import { useAsync } from '@/hooks/useAsync';
import { useDebounce } from '@/hooks/useDebounce';
import {
  COURSE_CATEGORIES,
  DIFFICULTIES,
  MOTION,
  staggerContainer,
} from '@/utils/constants';
import styles from './Courses.module.scss';

const Courses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  const [search, setSearch] = useState(query);
  const [category, setCategory] = useState('Todas');
  const [difficulty, setDifficulty] = useState('Todas');

  useEffect(() => {
    setSearch(query);
  }, [query]);

  const debouncedSearch = useDebounce(search, 300);

  const { data, loading } = useAsync(
    () => courseService.list({ search: debouncedSearch, category, difficulty }),
    {
      deps: [debouncedSearch, category, difficulty],
      initialData: { items: [], total: 0 },
    },
  );

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const filtersActive = Boolean(search.trim()) || category !== 'Todas' || difficulty !== 'Todas';

  const clearFilters = () => {
    setSearch('');
    setCategory('Todas');
    setDifficulty('Todas');
    setSearchParams({}, { replace: true });
  };

  return (
    <motion.div
      className={styles.page}
      variants={staggerContainer(0.08)}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        eyebrow="Catalogo"
        title="Cursos"
        subtitle="Explora o catalogo completo do IPIB Code e encontra o curso certo para o teu percurso."
      />

      {/* ---------------- Filters ---------------- */}
      <motion.div variants={MOTION.fadeUp}>
        <Card className={styles.filtersCard}>
          <div className={styles.searchField}>
            <Search size={17} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Procurar por titulo ou descricao..."
              aria-label="Procurar cursos"
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Limpar pesquisa">
                <X size={15} />
              </button>
            )}
          </div>

          <label className={styles.selectField}>
            <span>Categoria</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filtrar por categoria"
            >
              <option value="Todas">Todas</option>
              {COURSE_CATEGORIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.selectField}>
            <span>Dificuldade</span>
            <select
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              aria-label="Filtrar por dificuldade"
            >
              <option value="Todas">Todas</option>
              {DIFFICULTIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          {filtersActive && (
            <Button
              variant="ghost"
              icon={X}
              onClick={clearFilters}
              className={styles.clearButton}
            >
              Limpar filtros
            </Button>
          )}
        </Card>
      </motion.div>

      {/* ---------------- Results ---------------- */}
      <motion.div variants={MOTION.fadeUp} className={styles.resultsBar}>
        <p className={styles.resultsCount} aria-live="polite">
          {loading
            ? 'A procurar cursos...'
            : `${total} ${total === 1 ? 'curso encontrado' : 'cursos encontrados'}`}
        </p>

        {filtersActive && (
          <div className={styles.activeFilters}>
            {search.trim() && (
              <Badge variant="primary" size="sm">
                Pesquisa: {search.trim()}
              </Badge>
            )}
            {category !== 'Todas' && (
              <Badge variant="purple" size="sm">
                {category}
              </Badge>
            )}
            {difficulty !== 'Todas' && (
              <Badge variant="neutral" size="sm">
                {difficulty}
              </Badge>
            )}
          </div>
        )}
      </motion.div>

      {/* ---------------- Grid ---------------- */}
      {loading ? (
        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} variant="card" height={340} />
          ))}
        </div>
      ) : items.length > 0 ? (
        <motion.div
          className={styles.grid}
          variants={staggerContainer(0.06)}
          initial="hidden"
          animate="visible"
        >
          {items.map((course) => (
            <motion.div key={course.id} variants={MOTION.fadeUp}>
              <CourseCard course={course} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <EmptyState
          icon={SearchX}
          title="Nenhum curso encontrado"
          description="Nao encontramos cursos com os filtros atuais. Tenta ajustar a pesquisa ou limpar os filtros."
          action={
            filtersActive ? (
              <Button variant="primary" icon={RefreshCw} onClick={clearFilters}>
                Limpar filtros
              </Button>
            ) : null
          }
        />
      )}
    </motion.div>
  );
};

export default Courses;
