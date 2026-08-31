import api from './api';
export const getUnifiedDashboard = () => api.get('/dashboard/unified').then((r) => r.data);
