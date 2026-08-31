import api from './api';
export const getLinkedinAudit = () => api.get('/linkedin-audit').then((r) => r.data);
