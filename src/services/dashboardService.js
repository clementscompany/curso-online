import api from './api';

export const dashboardService = {
  async getOverview() {
    const { data } = await api.get('/dashboard');
    return data;
  },

  async getNotifications() {
    const { data } = await api.get('/notifications');
    return data.items;
  },

  async getMessages() {
    const { data } = await api.get('/messages');
    return data.items;
  },
};

export const rankingService = {
  async list(params) {
    const { data } = await api.get('/ranking', { params });
    return data;
  },
};

export const certificateService = {
  async list() {
    const { data } = await api.get('/certificates');
    return data.items;
  },
  async getById(id) {
    const { data } = await api.get(`/certificates/${id}`);
    return data;
  },
};

export const contentService = {
  async getLanding() {
    const { data } = await api.get('/landing');
    return data;
  },
  async getEditorWorkspace() {
    const { data } = await api.get('/editor/workspace');
    return data;
  },
  async getProfile(id) {
    const { data } = await api.get(`/profile/${id}`);
    return data;
  },
};

export default dashboardService;
