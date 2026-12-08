import api from './api';

export const challengeService = {
  async list(params) {
    const { data } = await api.get('/challenges', { params });
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`/challenges/${id}`);
    return data;
  },

  async submit(id, code) {
    const { data } = await api.post(`/challenges/${id}/submit`, { code });
    return data;
  },
};

export default challengeService;
