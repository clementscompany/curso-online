import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import courseService from '@/services/courseService';
import { courses as fallbackCourses } from '@/services/mockData';

const CoursesContext = createContext(null);

export function CoursesProvider({ children }) {
  const [courses, setCourses] = useState(fallbackCourses);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    try {
      const { items } = await courseService.list(params);
      setCourses(items);
      return items;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const enroll = useCallback(async (courseId) => {
    await courseService.enroll(courseId);
    setCourses((previous) =>
      previous.map((course) => (course.id === courseId ? { ...course, enrolled: true } : course)),
    );
  }, []);

  const updateProgress = useCallback(async (courseId, progress) => {
    await courseService.updateProgress(courseId, progress);
    setCourses((previous) =>
      previous.map((course) => (course.id === courseId ? { ...course, progress } : course)),
    );
  }, []);

  const value = useMemo(
    () => ({
      courses,
      loading,
      error,
      refresh,
      enroll,
      updateProgress,
      getCourse: (id) => courses.find((course) => course.id === id),
      enrolledCourses: courses.filter((course) => course.enrolled),
      continueCourses: courses.filter((course) => course.enrolled && course.progress < 100),
    }),
    [courses, loading, error, refresh, enroll, updateProgress],
  );

  return <CoursesContext.Provider value={value}>{children}</CoursesContext.Provider>;
}

export function useCourses() {
  const context = useContext(CoursesContext);
  if (!context) throw new Error('useCourses deve ser usado dentro de <CoursesProvider>.');
  return context;
}

export default CoursesContext;
