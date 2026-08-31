import api from './api';
export const getGithubDeepDive = (username) => api.get(`/deep-dive/github/${username}`).then((r) => r.data);
