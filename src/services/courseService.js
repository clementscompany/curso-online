import api from './api';

export const courseService = {
  async list(params) {
    const { data } = await api.get('/courses', { params });
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`/courses/${id}`);
    return data;
  },

  async getLesson(courseId, lessonId) {
    const { data } = await api.get(`/courses/${courseId}/lessons/${lessonId}`);
    return data;
  },

  async enroll(id) {
    const { data } = await api.post(`/courses/${id}/enroll`);
    return data;
  },

  async updateProgress(id, progress) {
    const { data } = await api.post(`/courses/${id}/progress`, { progress });
    return data;
  },
};

export default courseService;
