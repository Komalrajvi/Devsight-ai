import api from './api';

export const getGithubStats = (username) =>
  api.get(`/stats/github/${username}`).then((r) => r.data);

export const getLeetcodeStats = (username) =>
  api.get(`/stats/leetcode/${username}`).then((r) => r.data);

export const getLinkedinStats = (username) =>
  api.get(`/stats/linkedin/${username}`).then((r) => r.data);

export const getHackerrankStats = (username) =>
  api.get(`/stats/hackerrank/${username}`).then((r) => r.data);

export const getCodechefStats = (username) =>
  api.get(`/stats/codechef/${username}`).then((r) => r.data);

export const getGithubContributions = (username) =>
  api.get(`/stats/github/${username}/contributions`).then((r) => r.data);

export const getLeetcodeCalendar = (username) =>
  api.get(`/stats/leetcode/${username}/calendar`).then((r) => r.data);

export const getInsights = () => api.get('/insights').then((r) => r.data);

export const getHealthScore = () => api.get('/health-score').then((r) => r.data);
