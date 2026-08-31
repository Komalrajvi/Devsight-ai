import api from './api';
export const getLeetcodeDiagnostics = (username) => api.get(`/leetcode-diagnostics/${username}`).then((r) => r.data);
