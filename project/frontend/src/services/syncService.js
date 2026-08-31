import api from './api';
export const getSyncStatus = () => api.get('/sync/status').then((r) => r.data);
export const triggerSync = (platform) => api.post(`/sync/${platform}`).then((r) => r.data);
