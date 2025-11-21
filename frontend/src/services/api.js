import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchLogs = (params = {}) => api.get('/logs', { params });
export const ingestLog = (payload) => api.post('/logs', payload);
export const fetchStats = () => api.get('/logs/stats');
export const fetchAlerts = (params = {}) => api.get('/alerts', { params });
export const fetchRules = () => api.get('/rules');
export const createRule = (payload) => api.post('/rules', payload);
export const updateRule = (id, payload) => api.put(`/rules/${id}`, payload);
export const deleteRule = (id) => api.delete(`/rules/${id}`);
export const fetchServices = () => api.get('/services');
export const createService = (payload) => api.post('/services', payload);
export const updateService = (id, payload) => api.put(`/services/${id}`, payload);
export const deleteService = (id) => api.delete(`/services/${id}`);
export const acknowledgeAlert = (id) => api.patch(`/alerts/${id}/ack`);
export const resolveAlert = (id) => api.patch(`/alerts/${id}/resolve`);
export const triggerTestAlert = () => api.post('/alerts/test');

export default api;

