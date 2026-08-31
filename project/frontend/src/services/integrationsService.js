import api from './api';
export const getIntegrations = () => api.get('/integrations').then((r) => r.data);
export const updatePrivacy = (payload) => api.put('/integrations/privacy', payload).then((r) => r.data);
export const deleteAccount = () => api.delete('/integrations/account').then((r) => r.data);
